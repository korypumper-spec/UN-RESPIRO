package com.unrespiro.app.data.local.dao

import androidx.room.Dao
import androidx.room.Embedded
import androidx.room.Insert
import androidx.room.Query
import com.unrespiro.app.data.local.entity.QuoteEntity
import com.unrespiro.app.data.local.entity.QuoteHistoryEntity
import kotlinx.coroutines.flow.Flow

data class HistoryWithQuoteRow(
    val historyId: Long,
    val viewedAt: Long,
    @Embedded val quote: QuoteEntity,
    val categoryName: String
)

@Dao
interface QuoteHistoryDao {
    @Query(
        """
        SELECT h.id AS historyId, h.viewedAt AS viewedAt,
               q.id AS id, q.categoryId AS categoryId, q.text AS text, q.backgroundId AS backgroundId, q.tags AS tags,
               c.name AS categoryName
        FROM quote_history h
        INNER JOIN quotes q ON h.quoteId = q.id
        INNER JOIN categories c ON q.categoryId = c.id
        ORDER BY h.viewedAt DESC
        LIMIT 200
        """
    )
    fun observeHistory(): Flow<List<HistoryWithQuoteRow>>

    @Insert
    suspend fun insert(entry: QuoteHistoryEntity)

    @Query("DELETE FROM quote_history WHERE id = :historyId")
    suspend fun deleteById(historyId: Long)

    @Query("DELETE FROM quote_history")
    suspend fun deleteAll()
}
