package com.unrespiro.app

import android.content.Context
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.unrespiro.app.data.local.QuoteDatabaseInitializer
import com.unrespiro.app.data.local.UnRespiroDatabase
import com.unrespiro.app.data.local.entity.FavoriteEntity
import com.unrespiro.app.data.local.entity.QuoteHistoryEntity
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class UnRespiroDatabaseTest {

    private lateinit var context: Context
    private lateinit var database: UnRespiroDatabase

    @Before
    fun setup() {
        context = ApplicationProvider.getApplicationContext()
        database = Room.inMemoryDatabaseBuilder(context, UnRespiroDatabase::class.java)
            .allowMainThreadQueries()
            .build()
    }

    @After
    fun teardown() {
        database.close()
    }

    @Test
    fun prepopulates1600QuotesIdempotentlyAndHandlesFavoritesAndHistory() = runBlocking {
        val initializer = QuoteDatabaseInitializer(context, database)
        initializer.ensureInitializedAndValidated()
        // Second call simulates app restart and must not duplicate records
        initializer.ensureInitializedAndValidated()

        assertEquals(8, database.categoryDao().count())
        assertEquals(1600, database.quoteDao().count())

        val firstQuote = database.quoteDao().getByCategory("tristeza").first()
        database.favoriteDao().insert(FavoriteEntity(quoteId = firstQuote.id, createdAt = 1000L))
        assertTrue(database.favoriteDao().isFavorite(firstQuote.id))

        database.favoriteDao().deleteByQuoteId(firstQuote.id)
        assertFalse(database.favoriteDao().isFavorite(firstQuote.id))

        database.quoteHistoryDao().insert(QuoteHistoryEntity(quoteId = firstQuote.id, viewedAt = 2000L))
        assertEquals(1, database.quoteHistoryDao().observeHistory().first().size)

        database.quoteHistoryDao().deleteAll()
        assertEquals(0, database.quoteHistoryDao().observeHistory().first().size)
    }
}
