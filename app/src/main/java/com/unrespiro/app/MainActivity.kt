package com.unrespiro.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.getValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.unrespiro.app.domain.model.UserPreferences
import com.unrespiro.app.ui.navigation.UnRespiroNavHost
import com.unrespiro.app.ui.theme.UnRespiroTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        val container = (application as UnRespiroApplication).container

        setContent {
            val preferences by container.preferencesRepository.preferences
                .collectAsStateWithLifecycle(initialValue = UserPreferences())

            UnRespiroTheme(preferences = preferences) {
                UnRespiroNavHost(container = container)
            }
        }
    }
}
