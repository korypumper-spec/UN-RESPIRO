package com.unrespiro.app.data.local.seed

import android.content.Context
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

@Serializable
data class CategorySeedDto(
    val id: String,
    val name: String,
    val description: String,
    val theme: String
)

@Serializable
data class QuoteSeedDto(
    val id: String,
    val categoryId: String,
    val text: String,
    val backgroundId: String,
    val tags: String
)

@Serializable
data class QuotesBankSeedDto(
    val version: Int,
    val categories: List<CategorySeedDto>,
    val quotes: List<QuoteSeedDto>
)

object QuotesBankAssetLoader {
    private val json = Json { ignoreUnknownKeys = true }

    fun loadFromAssets(context: Context, assetName: String = "quotes_bank.json"): QuotesBankSeedDto {
        val raw = context.assets.open(assetName).bufferedReader(Charsets.UTF_8).use { it.readText() }
        return json.decodeFromString(QuotesBankSeedDto.serializer(), raw)
    }

    fun parseJson(rawJson: String): QuotesBankSeedDto {
        return json.decodeFromString(QuotesBankSeedDto.serializer(), rawJson)
    }
}
