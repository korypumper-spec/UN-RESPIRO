package com.unrespiro.app.ui.components

import androidx.annotation.DrawableRes
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import com.unrespiro.app.R
import com.unrespiro.app.ui.theme.LocalHighContrast

data class CategoryVisualIdentity(
    @DrawableRes val drawableRes: Int,
    val accentColor: Color,
    val cardGradientTop: Color,
    val cardGradientBottom: Color
)

object CategoryVisualMapper {
    fun forCategory(categoryId: String): CategoryVisualIdentity = when (categoryId) {
        "tristeza" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_tristeza_lluvia,
            accentColor = Color(0xFF4F6D8A),
            cardGradientTop = Color(0xFF6B88A4),
            cardGradientBottom = Color(0xFF344B63)
        )
        "depresion_alegre" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_depresion_alegre_amanecer,
            accentColor = Color(0xFFC47A4C),
            cardGradientTop = Color(0xFFE19F70),
            cardGradientBottom = Color(0xFF8C5335)
        )
        "melancolia" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_melancolia_atardecer,
            accentColor = Color(0xFF6C5B8E),
            cardGradientTop = Color(0xFF7D699F),
            cardGradientBottom = Color(0xFF3E3159)
        )
        "amor" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_amor_luz_calida,
            accentColor = Color(0xFFB5656E),
            cardGradientTop = Color(0xFFD99596),
            cardGradientBottom = Color(0xFF864850)
        )
        "soledad" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_soledad_ventana,
            accentColor = Color(0xFF456278),
            cardGradientTop = Color(0xFF4B677E),
            cardGradientBottom = Color(0xFF213240)
        )
        "agradecimiento" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_agradecimiento_jardin,
            accentColor = Color(0xFF607E56),
            cardGradientTop = Color(0xFFDAB976),
            cardGradientBottom = Color(0xFF56744E)
        )
        "ansiedad" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_ansiedad_agua_calma,
            accentColor = Color(0xFF3E7872),
            cardGradientTop = Color(0xFF7AA79F),
            cardGradientBottom = Color(0xFF2D5954)
        )
        "alegria" -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_alegria_sol,
            accentColor = Color(0xFF9C7A22),
            cardGradientTop = Color(0xFFE9C46A),
            cardGradientBottom = Color(0xFF465E32)
        )
        else -> CategoryVisualIdentity(
            drawableRes = R.drawable.bg_ansiedad_agua_calma,
            accentColor = Color(0xFF3E7872),
            cardGradientTop = Color(0xFF7AA79F),
            cardGradientBottom = Color(0xFF2D5954)
        )
    }

    @DrawableRes
    fun drawableForBackgroundId(backgroundId: String): Int {
        return when {
            backgroundId.startsWith("tristeza") -> R.drawable.bg_tristeza_lluvia
            backgroundId.startsWith("depresion_alegre") -> R.drawable.bg_depresion_alegre_amanecer
            backgroundId.startsWith("melancolia") -> R.drawable.bg_melancolia_atardecer
            backgroundId.startsWith("amor") -> R.drawable.bg_amor_luz_calida
            backgroundId.startsWith("soledad") -> R.drawable.bg_soledad_ventana
            backgroundId.startsWith("agradecimiento") -> R.drawable.bg_agradecimiento_jardin
            backgroundId.startsWith("alegria") -> R.drawable.bg_alegria_sol
            else -> R.drawable.bg_ansiedad_agua_calma
        }
    }

    fun atmosphericTintFor(backgroundId: String): Pair<Color, Color> {
        return when (backgroundId) {
            "tristeza_cielo" -> Color(0x442E465E) to Color(0xAA172433)
            "tristeza_valle" -> Color(0x443B5561) to Color(0xAA1B2A30)
            "depresion_alegre_luz" -> Color(0x40A6633C) to Color(0xAA3A2216)
            "depresion_alegre_horizonte" -> Color(0x447B4E3C) to Color(0xAA2E1B16)
            "melancolia_noche" -> Color(0x55221A3D) to Color(0xBB140F24)
            "melancolia_horizonte" -> Color(0x44574378) to Color(0xAA241B38)
            "amor_durazno" -> Color(0x40945745) to Color(0xAA3B1F1B)
            "amor_rosa" -> Color(0x448E4855) to Color(0xAA391A22)
            "soledad_noche" -> Color(0x55172736) to Color(0xBB0C1620)
            "soledad_refugio" -> Color(0x44283D4A) to Color(0xAA132028)
            "agradecimiento_manana" -> Color(0x388A7738) to Color(0xAA2D3B24)
            "agradecimiento_dorado" -> Color(0x449B742E) to Color(0xAA3D2E15)
            "ansiedad_bosque" -> Color(0x402C594F) to Color(0xAA162E28)
            "ansiedad_brisa" -> Color(0x40335C67) to Color(0xAA162D33)
            "alegria_sol" -> Color(0x3C4F471C) to Color(0xAA221F0B)
            "alegria_pradera" -> Color(0x3C364926) to Color(0xAA172110)
            "alegria_luz" -> Color(0x3C5A441A) to Color(0xAA261D0B)
            else -> Color(0x401D262B) to Color(0xAA11171A)
        }
    }
}

@Composable
fun CategoryVisualBackdrop(
    categoryId: String,
    backgroundId: String,
    modifier: Modifier = Modifier,
    scrimIntensity: Float = 1f
) {
    val highContrast = LocalHighContrast.current
    val resId = CategoryVisualMapper.drawableForBackgroundId(backgroundId)
    val (tintTop, tintBottom) = CategoryVisualMapper.atmosphericTintFor(backgroundId)
    val extraAlpha = if (highContrast) 0.25f else 0f

    Box(modifier = modifier) {
        Image(
            painter = painterResource(id = resId),
            contentDescription = null,
            contentScale = ContentScale.Crop,
            modifier = Modifier.fillMaxSize()
        )
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        colors = listOf(
                            tintTop.copy(alpha = (tintTop.alpha * scrimIntensity + extraAlpha).coerceIn(0f, 0.92f)),
                            tintBottom.copy(alpha = (tintBottom.alpha * scrimIntensity + extraAlpha).coerceIn(0f, 0.95f))
                        )
                    )
                )
        )
    }
}
