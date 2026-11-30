package com.unrespiro.app.data.local.dao

import androidx.room.Dao
import androidx.room.Embedded
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Relation
import com.unrespiro.app.data.local.entity.CategoryEntity
import com.unrespiro.app.data.local.entity.FavoriteEntity
import com.unrespiro.app.data.local.entity.QuoteEntity
import kotlinx.coroutines.flow.Flow

data class FavoriteWithQuoteRow(
    val favoriteId: Long,
    val createdAt: Long,
    @Embedded val quote: QuoteEntity,
    val categoryName: String
)

@Dao
interface FavoriteDao {
    @Query(
        """
        SELECT f.id AS favoriteId, f.createdAt AS createdAt,
               q.id AS id, q.categoryId AS categoryId, q.text AS text, q.backgroundId AS backgroundId, q.tags AS tags,
               c.name AS categoryName
        FROM favorites f
        INNER JOIN quotes q ON f.quoteId = q.id
        INNER JOIN categories c ON q.categoryId = c.id
        ORDER BY f.createdAt DESC
        """
    )
    fun observeFavorites(): Flow<List<FavoriteWithQuoteRow>>

    @Query("SELECT EXISTS(SELECT 1 FROM favorites WHERE quoteId = :quoteId)")
    fun observeIsFavorite(quoteId: String): Flow<Boolean>

    @Query("SELECT EXISTS(SELECT 1 FROM favorites WHERE quoteId = :quoteId)")
    suspend fun isFavorite(quoteId: String): Boolean

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insert(favorite: FavoriteEntity)

    @Query("DELETE FROM favorites WHERE quoteId = :quoteId")
    suspend fun deleteByQuoteId(quoteId: String)

    @Query("DELETE FROM favorites")
    suspend fun deleteAll()
}
