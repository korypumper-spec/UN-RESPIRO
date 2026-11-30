package com.unrespiro.app.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.withTransaction
import com.unrespiro.app.data.local.dao.CategoryDao
import com.unrespiro.app.data.local.dao.FavoriteDao
import com.unrespiro.app.data.local.dao.QuoteDao
import com.unrespiro.app.data.local.dao.QuoteHistoryDao
import com.unrespiro.app.data.local.entity.CategoryEntity
import com.unrespiro.app.data.local.entity.FavoriteEntity
import com.unrespiro.app.data.local.entity.QuoteEntity
import com.unrespiro.app.data.local.entity.QuoteHistoryEntity
import com.unrespiro.app.data.local.seed.QuotesBankAssetLoader
import com.unrespiro.app.domain.model.Category
import com.unrespiro.app.domain.model.Quote
import com.unrespiro.app.domain.validation.QuotesBankValidator

@Database(
    entities = [
        CategoryEntity::class,
        QuoteEntity::class,
        FavoriteEntity::class,
        QuoteHistoryEntity::class
    ],
    version = 1,
    exportSchema = true
)
abstract class UnRespiroDatabase : RoomDatabase() {
    abstract fun categoryDao(): CategoryDao
    abstract fun quoteDao(): QuoteDao
    abstract fun favoriteDao(): FavoriteDao
    abstract fun quoteHistoryDao(): QuoteHistoryDao

    companion object {
        @Volatile
        private var INSTANCE: UnRespiroDatabase? = null

        fun getInstance(context: Context): UnRespiroDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    UnRespiroDatabase::class.java,
                    "un_respiro.db"
                ).build().also { INSTANCE = it }
            }
        }
    }
}

class QuoteDatabaseInitializer(
    private val context: Context,
    private val database: UnRespiroDatabase
) {
    /**
     * Idempotently ensures the database is populated with all 8 categories and 1,600 quotes,
     * and validates referential integrity and uniqueness without duplicating rows across restarts.
     */
    suspend fun ensureInitializedAndValidated() {
        val catCount = database.categoryDao().count()
        val quoteCount = database.quoteDao().count()
        val depressionCategory = database.categoryDao().getById("depresion_alegre")

        if (catCount == QuotesBankValidator.EXPECTED_CATEGORY_COUNT &&
            quoteCount == QuotesBankValidator.EXPECTED_TOTAL_QUOTES &&
            depressionCategory?.name == "Depresión"
        ) {
            return
        }

        val seed = QuotesBankAssetLoader.loadFromAssets(context)
        val domainCategories = seed.categories.map {
            Category(id = it.id, name = it.name, description = it.description, theme = it.theme)
        }
        val domainQuotes = seed.quotes.map {
            Quote(
                id = it.id,
                categoryId = it.categoryId,
                text = it.text,
                backgroundId = it.backgroundId,
                tags = it.tags
            )
        }

        val report = QuotesBankValidator.validate(domainCategories, domainQuotes)
        check(report.isValid) {
            "Error de validación en el banco de frases: ${report.errors.joinToString("; ")}"
        }

        database.withTransaction {
            val categoryEntities = seed.categories.map {
                CategoryEntity(id = it.id, name = it.name, description = it.description, theme = it.theme)
            }
            database.categoryDao().insertAll(categoryEntities)
            database.categoryDao().updateAll(categoryEntities)
            database.quoteDao().insertAll(
                seed.quotes.map {
                    QuoteEntity(
                        id = it.id,
                        categoryId = it.categoryId,
                        text = it.text,
                        backgroundId = it.backgroundId,
                        tags = it.tags
                    )
                }
            )
        }
    }
}
