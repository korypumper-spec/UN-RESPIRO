package com.unrespiro.app.ui.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.unrespiro.app.R

@Composable
fun AppLogo(
    modifier: Modifier = Modifier,
    size: Dp = 76.dp,
    @Suppress("UNUSED_PARAMETER") primaryColor: Color = Color.Unspecified,
    @Suppress("UNUSED_PARAMETER") accentColor: Color = Color.Unspecified
) {
    Image(
        painter = painterResource(id = R.drawable.app_brand_icon),
        contentDescription = "Icono de Un Respiro",
        contentScale = ContentScale.Crop,
        modifier = modifier
            .size(size)
            .clip(RoundedCornerShape(percent = 22))
    )
}
