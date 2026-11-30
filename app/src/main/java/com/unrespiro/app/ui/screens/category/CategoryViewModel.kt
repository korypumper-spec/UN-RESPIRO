package com.unrespiro.app.ui.screens.category

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.unrespiro.app.data.repository.UnRespiroRepository
import com.unrespiro.app.domain.model.Category
import com.unrespiro.app.domain.model.Quote
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flatMapLatest
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class CategoryUiState(
    val category: Category? = null,
    val currentQuote: Quote? = null,
    val isFavorite: Boolean = false,
    val isLoading: Boolean = true
)

@OptIn(ExperimentalCoroutinesApi::class)
class CategoryViewModel(
    private val repository: UnRespiroRepository,
    private val categoryId: String,
    private val initialQuoteId: String?
) : ViewModel() {

    private val categoryFlow = MutableStateFlow<Category?>(null)
    private val currentQuoteFlow = MutableStateFlow<Quote?>(null)
    private val loadingFlow = MutableStateFlow(true)

    private val isFavoriteFlow = currentQuoteFlow.flatMapLatest { quote ->
        if (quote == null) flowOf(false) else repository.observeIsFavorite(quote.id)
    }

    val uiState: StateFlow<CategoryUiState> = combine(
        categoryFlow,
        currentQuoteFlow,
        isFavoriteFlow,
        loadingFlow
    ) { category, quote, isFav, isLoading ->
        CategoryUiState(
            category = category,
            currentQuote = quote,
            isFavorite = isFav,
            isLoading = isLoading
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = CategoryUiState()
    )

    init {
        loadInitial()
    }

    private fun loadInitial() {
        viewModelScope.launch {
            loadingFlow.value = true
            repository.initialize()
            categoryFlow.value = repository.getCategory(categoryId)
            val quote = if (!initialQuoteId.isNullOrBlank()) {
                repository.getSpecificQuote(initialQuoteId, recordHistory = false)
                    ?: repository.getNextRandomQuote(categoryId, recordHistory = true)
            } else {
                repository.getNextRandomQuote(categoryId, recordHistory = true)
            }
            currentQuoteFlow.value = quote
            loadingFlow.value = false
        }
    }

    fun showAnotherQuote() {
        viewModelScope.launch {
            val next = repository.getNextRandomQuote(categoryId, recordHistory = true)
            if (next != null) {
                currentQuoteFlow.value = next
            }
        }
    }

    fun toggleFavorite() {
        val quote = currentQuoteFlow.value ?: return
        viewModelScope.launch {
            repository.toggleFavorite(quote.id)
        }
    }

    companion object {
        fun factory(
            repository: UnRespiroRepository,
            categoryId: String,
            initialQuoteId: String?
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T {
                return CategoryViewModel(repository, categoryId, initialQuoteId) as T
            }
        }
    }
}
