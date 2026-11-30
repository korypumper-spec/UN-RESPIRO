package com.unrespiro.app.ui.screens.settings

import androidx.lifecycle.ViewModel
import androidx.lifecycle.ViewModelProvider
import androidx.lifecycle.viewModelScope
import com.unrespiro.app.data.preferences.UserPreferencesRepository
import com.unrespiro.app.data.repository.UnRespiroRepository
import com.unrespiro.app.domain.model.FontScaleOption
import com.unrespiro.app.domain.model.ThemeMode
import com.unrespiro.app.domain.model.UserPreferences
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class SettingsViewModel(
    private val preferencesRepository: UserPreferencesRepository,
    private val repository: UnRespiroRepository
) : ViewModel() {

    val preferences: StateFlow<UserPreferences> = preferencesRepository.preferences
        .stateIn(
            scope = viewModelScope,
            started = SharingStarted.WhileSubscribed(5_000),
            initialValue = UserPreferences()
        )

    fun setThemeMode(mode: ThemeMode) {
        viewModelScope.launch { preferencesRepository.setThemeMode(mode) }
    }

    fun setFontScale(option: FontScaleOption) {
        viewModelScope.launch { preferencesRepository.setFontScale(option) }
    }

    fun setReduceAnimations(enabled: Boolean) {
        viewModelScope.launch { preferencesRepository.setReduceAnimations(enabled) }
    }

    fun setHighContrast(enabled: Boolean) {
        viewModelScope.launch { preferencesRepository.setHighContrast(enabled) }
    }

    fun clearHistory() {
        viewModelScope.launch { repository.clearHistory() }
    }

    fun clearAllLocalData() {
        viewModelScope.launch { repository.clearAllLocalData() }
    }

    companion object {
        fun factory(
            preferencesRepository: UserPreferencesRepository,
            repository: UnRespiroRepository
        ): ViewModelProvider.Factory = object : ViewModelProvider.Factory {
            @Suppress("UNCHECKED_CAST")
            override fun <T : ViewModel> create(modelClass: Class<T>): T {
                return SettingsViewModel(preferencesRepository, repository) as T
            }
        }
    }
}
