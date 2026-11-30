package com.unrespiro.app

import android.app.Application
import android.content.Context
import com.unrespiro.app.data.local.QuoteDatabaseInitializer
import com.unrespiro.app.data.local.UnRespiroDatabase
import com.unrespiro.app.data.preferences.UserPreferencesRepository
import com.unrespiro.app.data.repository.UnRespiroRepository
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

class AppContainer(context: Context) {
    val database: UnRespiroDatabase = UnRespiroDatabase.getInstance(context)
    val initializer: QuoteDatabaseInitializer = QuoteDatabaseInitializer(context, database)
    val preferencesRepository: UserPreferencesRepository = UserPreferencesRepository(context)
    val repository: UnRespiroRepository = UnRespiroRepository(
        database = database,
        initializer = initializer,
        preferencesRepository = preferencesRepository
    )
}

class UnRespiroApplication : Application() {
    lateinit var container: AppContainer
        private set

    private val appScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    override fun onCreate() {
        super.onCreate()
        container = AppContainer(this)
        appScope.launch {
            container.repository.initialize()
        }
    }
}
