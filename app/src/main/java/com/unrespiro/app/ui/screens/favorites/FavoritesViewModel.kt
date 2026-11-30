package com.unrespiro.app.ui.screens.favorites

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.unrespiro.app.data.repository.UnRespiroRepository
import com.unrespiro.app.domain.model.Category
import com.unrespiro.app.domain.model.FavoriteQuote
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

data class FavoritesUiState(
    val categories: List<Category> = emptyList(),
    val selectedCategoryId: String? = null,
    val favorites: List<FavoriteQuote> = emptyList()
)

class FavoritesViewModel(
    private val repository: UnRespiroRepository
) : ViewModel() {

    private val selectedCategoryFlow = MutableStateFlow<String?>(null)

    val uiState: StateFlow<FavoritesUiState> = combine(
        repository.observeCategories(),
        repository.observeFavorites(),
        selectedCategoryFlow
    ) { categories, favorites, selectedId ->
        val filtered = if (selectedId == null) {
            favorites
        } else {
            favorites.filter { it.quote.categoryId == selectedId }
        }
        FavoritesUiState(
            categories = categories,
            selectedCategoryId = selectedId,
            favorites = filtered
        )
    }.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5_000),
        initialValue = FavoritesUiState()
    )

    fun selectCategoryFilter(categoryId: String?) {
        selectedCategoryFlow.value = categoryId
    }

    fun removeFavorite(quoteId: String) {
        viewModelScope.launch {
            repository.removeFavorite(quoteId)
        }
    }

    companion object {
        fun factory(repository: UnRespiroRepository): ViewModelProvider.Factory =
            object : ViewModelProvider.Factory {
                @Suppress("UNCHECKED_CAST")
                override fun <T : ViewModel> create(modelClass: Class<T>): T {
                    return FavoritesViewModel(repository) as T
                }
            }
    }
}
