package com.unrespiro.app.data.repository

import com.unrespiro.app.data.local.QuoteDatabaseInitializer
import com.unrespiro.app.data.local.UnRespiroDatabase
import com.unrespiro.app.data.local.entity.FavoriteEntity
import com.unrespiro.app.data.local.entity.QuoteHistoryEntity
import com.unrespiro.app.data.preferences.UserPreferencesRepository
import com.unrespiro.app.domain.model.Category
import com.unrespiro.app.domain.model.FavoriteQuote
import com.unrespiro.app.domain.model.HistoryEntry
import com.unrespiro.app.domain.model.Quote
import com.unrespiro.app.domain.random.CategoryQuoteSessionManager
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

class UnRespiroRepository(
    private val database: UnRespiroDatabase,
    private val initializer: QuoteDatabaseInitializer,
    private val preferencesRepository: UserPreferencesRepository,
    private val sessionManager: CategoryQuoteSessionManager = CategoryQuoteSessionManager()
) {
    private val categoryDao = database.categoryDao()
    private val quoteDao = database.quoteDao()
    private val favoriteDao = database.favoriteDao()
    private val historyDao = database.quoteHistoryDao()

    suspend fun initialize() {
        initializer.ensureInitializedAndValidated()
    }

    fun observeCategories(): Flow<List<Category>> =
        categoryDao.observeAll().map { rows ->
            rows.map { Category(it.id, it.name, it.description, it.theme) }
        }

    suspend fun getCategory(categoryId: String): Category? =
        categoryDao.getById(categoryId)?.let {
            Category(it.id, it.name, it.description, it.theme)
        }

    suspend fun getNextRandomQuote(categoryId: String, recordHistory: Boolean = true): Quote? {
        initialize()
        val quotes = quoteDao.getByCategory(categoryId).map {
            Quote(it.id, it.categoryId, it.text, it.backgroundId, it.tags)
        }
        val chosen = sessionManager.nextQuote(categoryId, quotes) ?: return null
        if (recordHistory) {
            historyDao.insert(
                QuoteHistoryEntity(
                    quoteId = chosen.id,
                    viewedAt = System.currentTimeMillis()
                )
            )
        }
        return chosen
    }

    suspend fun getSpecificQuote(quoteId: String, recordHistory: Boolean = false): Quote? {
        initialize()
        val entity = quoteDao.getById(quoteId) ?: return null
        val quote = Quote(entity.id, entity.categoryId, entity.text, entity.backgroundId, entity.tags)
        val allInCat = quoteDao.getByCategory(entity.categoryId).map {
            Quote(it.id, it.categoryId, it.text, it.backgroundId, it.tags)
        }
        sessionManager.markShown(entity.categoryId, quote.id, allInCat)
        if (recordHistory) {
            historyDao.insert(
                QuoteHistoryEntity(
                    quoteId = quote.id,
                    viewedAt = System.currentTimeMillis()
                )
            )
        }
        return quote
    }

    fun observeIsFavorite(quoteId: String): Flow<Boolean> =
        favoriteDao.observeIsFavorite(quoteId)

    suspend fun toggleFavorite(quoteId: String): Boolean {
        val currentlyFav = favoriteDao.isFavorite(quoteId)
        if (currentlyFav) {
            favoriteDao.deleteByQuoteId(quoteId)
            return false
        } else {
            favoriteDao.insert(
                FavoriteEntity(
                    quoteId = quoteId,
                    createdAt = System.currentTimeMillis()
                )
            )
            return true
        }
    }

    suspend fun removeFavorite(quoteId: String) {
        favoriteDao.deleteByQuoteId(quoteId)
    }

    fun observeFavorites(): Flow<List<FavoriteQuote>> =
        favoriteDao.observeFavorites().map { rows ->
            rows.map { row ->
                FavoriteQuote(
                    favoriteId = row.favoriteId,
                    quote = Quote(
                        id = row.quote.id,
                        categoryId = row.quote.categoryId,
                        text = row.quote.text,
                        backgroundId = row.quote.backgroundId,
                        tags = row.quote.tags
                    ),
                    categoryName = row.categoryName,
                    createdAt = row.createdAt
                )
            }
        }

    fun observeHistory(): Flow<List<HistoryEntry>> =
        historyDao.observeHistory().map { rows ->
            rows.map { row ->
                HistoryEntry(
                    historyId = row.historyId,
                    quote = Quote(
                        id = row.quote.id,
                        categoryId = row.quote.categoryId,
                        text = row.quote.text,
                        backgroundId = row.quote.backgroundId,
                        tags = row.quote.tags
                    ),
                    categoryName = row.categoryName,
                    viewedAt = row.viewedAt
                )
            }
        }

    suspend fun deleteHistoryItem(historyId: Long) {
        historyDao.deleteById(historyId)
    }

    suspend fun clearHistory() {
        historyDao.deleteAll()
    }

    suspend fun clearAllLocalData() {
        historyDao.deleteAll()
        favoriteDao.deleteAll()
        preferencesRepository.resetAll()
        sessionManager.resetAll()
    }
}
