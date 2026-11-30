package com.unrespiro.app.domain.validation

import com.unrespiro.app.domain.model.Category
import com.unrespiro.app.domain.model.Quote

data class ValidationReport(
    val isValid: Boolean,
    val errors: List<String>
)

object QuotesBankValidator {
    const val EXPECTED_CATEGORY_COUNT = 8
    const val EXPECTED_QUOTES_PER_CATEGORY = 200
    const val EXPECTED_TOTAL_QUOTES = 1600

    val VALID_BACKGROUNDS_BY_CATEGORY: Map<String, Set<String>> = mapOf(
        "tristeza" to setOf("tristeza_lluvia", "tristeza_cielo", "tristeza_valle"),
        "depresion_alegre" to setOf("depresion_alegre_amanecer", "depresion_alegre_luz", "depresion_alegre_horizonte"),
        "melancolia" to setOf("melancolia_atardecer", "melancolia_noche", "melancolia_horizonte"),
        "amor" to setOf("amor_luz_calida", "amor_durazno", "amor_rosa"),
        "soledad" to setOf("soledad_ventana", "soledad_noche", "soledad_refugio"),
        "agradecimiento" to setOf("agradecimiento_jardin", "agradecimiento_manana", "agradecimiento_dorado"),
        "ansiedad" to setOf("ansiedad_agua_calma", "ansiedad_bosque", "ansiedad_brisa"),
        "alegria" to setOf("alegria_sol", "alegria_pradera", "alegria_luz")
    )

    fun validate(categories: List<Category>, quotes: List<Quote>): ValidationReport {
        val errors = mutableListOf<String>()

        if (categories.size != EXPECTED_CATEGORY_COUNT) {
            errors += "Se esperaban $EXPECTED_CATEGORY_COUNT categorías y se encontraron ${categories.size}."
        }

        val categoryIds = categories.map { it.id }.toSet()
        if (categoryIds.size != categories.size) {
            errors += "Existen identificadores de categoría duplicados."
        }

        if (quotes.size != EXPECTED_TOTAL_QUOTES) {
            errors += "Se esperaban $EXPECTED_TOTAL_QUOTES frases y se encontraron ${quotes.size}."
        }

        val seenIds = mutableSetOf<String>()
        val seenNormalizedTexts = mutableSetOf<String>()
        val countByCategory = mutableMapOf<String, Int>()

        quotes.forEach { quote ->
            if (quote.id.isBlank()) {
                errors += "Existe una frase con identificador vacío."
            } else if (!seenIds.add(quote.id)) {
                errors += "Identificador de frase duplicado: ${quote.id}."
            }

            if (quote.text.isBlank()) {
                errors += "La frase ${quote.id} tiene texto vacío."
            } else {
                val normalized = quote.text.lowercase()
                    .replace(Regex("[.,;:¡!¿?«»\"']"), "")
                    .trim()
                if (!seenNormalizedTexts.add(normalized)) {
                    errors += "Texto de frase duplicado en ${quote.id}."
                }
            }

            if (quote.categoryId !in categoryIds) {
                errors += "La frase ${quote.id} referencia una categoría inexistente: ${quote.categoryId}."
            } else {
                countByCategory[quote.categoryId] = (countByCategory[quote.categoryId] ?: 0) + 1
            }

            val validBgs = VALID_BACKGROUNDS_BY_CATEGORY[quote.categoryId].orEmpty()
            if (quote.backgroundId !in validBgs) {
                errors += "Fondo inválido ${quote.backgroundId} para la frase ${quote.id}."
            }
        }

        categoryIds.forEach { catId ->
            val count = countByCategory[catId] ?: 0
            if (count != EXPECTED_QUOTES_PER_CATEGORY) {
                errors += "La categoría $catId tiene $count frases (se esperaban $EXPECTED_QUOTES_PER_CATEGORY)."
            }
        }

        return ValidationReport(isValid = errors.isEmpty(), errors = errors)
    }
}
