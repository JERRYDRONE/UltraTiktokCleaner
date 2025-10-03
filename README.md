# 🚀 Ultra TikTok Cleaner

**Desarrollado por: Sager (Jerrydrone75)**

Herramienta automatizada para eliminar **TODOS** los videos compartidos de tu perfil de TikTok de forma rápida y eficiente.

## ✨ Características

- 🎯 **Elimina automáticamente** todos los videos compartidos
- ⚡ **Dos modos de velocidad**: Normal y Ultra Rápido
- 🤫 **Modo silencioso** con logs mínimos para máxima velocidad
- 📊 **Progreso automático** muestra progreso cada 100 videos procesados
- 🛡️ **Seguridad**: Evita doble clic que re-comparte videos
- 🔄 **Detección inteligente** de botones específicos de TikTok
- ⏹️ **Control total**: Inicia, detén o prueba cuando quieras

## 🎮 Comandos Disponibles

| Comando | Descripción | Velocidad | Logs |
|---------|-------------|-----------|------|
| `ultraCleaner.start()` | Eliminar todos (modo normal) | Normal | Detallados |
| `ultraCleaner.fast()` | Eliminar todos (ultra rápido) | Máxima | Mínimos |
| `ultraCleaner.once()` | Eliminar solo el actual | - | Básicos |
| `ultraCleaner.stop()` | Detener proceso | - | - |

## 📋 Instrucciones de Uso

### 1. Preparación
1. Ve a tu **perfil de TikTok**
2. Haz clic en **"Publicaciones compartidas"**
3. **Abre el primer video** (entra dentro del video más reciente)

### 2. Ejecución
1. Abre la **consola del navegador** (F12 → pestaña "Console")
2. **Copia y pega** todo el código de `ultra_console_cleaner.js`
3. Presiona **Enter** para cargar el script
4. Ejecuta el comando deseado:

```javascript
// Para máxima velocidad (recomendado)
ultraCleaner.fast()

// Para modo normal con logs detallados
ultraCleaner.start() 

// Para probar con un solo video
ultraCleaner.once()
```

### 3. Control
```javascript
// Detener en cualquier momento
ultraCleaner.stop()

// Ver progreso manual (opcional)
ultraCleaner.status()
```

## ⚡ Velocidades de Procesamiento

| Modo | Tiempo por Video | Ideal Para |
|------|------------------|------------|
| **Normal** | ~4-5 segundos | Conexión a internet lenta, mayor estabilidad |
| **Rápido** | ~2-3 segundos | Conexión a internet buena, máxima velocidad |

## 📊 Sistema de Progreso

### Progreso Automático
- Se muestra **cada 100 videos** procesados
- Formato: `📊 Procesados: 200 | Eliminados: 195 | Errores: 5`
- Incluye **tasa de éxito** en porcentaje

### Reporte Final
Al completar el proceso verás:
```
🎊 REPORTE FINAL
🎬 Total procesados: 450
✅ Videos eliminados: 445
❌ Errores: 5
📈 Tasa de éxito: 98.9%
```

## 🔧 Funcionamiento Técnico

### Detección de Botones
- **Botón de eliminar**: Detecta el ícono específico de "compartir" con SVG amarillo
- **Botón siguiente**: Busca el botón "Ir al siguiente video" con múltiples selectores
- **Métodos de respaldo**: Flecha hacia abajo, Page Down, scroll manual

### Seguridad Anti-Doble-Clic
- **Un solo clic** por botón para evitar re-compartir
- **Pausas optimizadas** para procesamiento correcto
- **Confirmación automática** de diálogos de eliminación

### Compatibilidad
- ✅ **Chrome/Chromium** (recomendado)
- ✅ **Firefox**
- ✅ **Edge**
- ✅ **Safari**

## ⚠️ Consideraciones Importantes

### Antes de Usar
- ⚠️ **Respalda** videos importantes antes de eliminar
- ⚠️ **Revisa** que estés en la sección correcta ("Publicaciones compartidas")
- ⚠️ **Conexión estable** recomendada para mejores resultados

### Durante el Proceso
- 🔒 **No cambies de pestaña** mientras se ejecuta
- 🔒 **No interactúes** con la página manualmente
- 🔒 **Mantén** la ventana visible y activa

### Limitaciones
- 📱 **Solo funciona en navegador web** (no en app móvil)
- 🌐 **Requiere JavaScript habilitado**
- ⏱️ **Tiempo total** depende de la cantidad de videos compartidos

## 🚨 Solución de Problemas

### El script no encuentra botones
```javascript
// Verifica que estés en el video correcto
ultraCleaner.once()  // Prueba con uno solo
```

### Proceso muy lento
```javascript
// Usa el modo rápido
ultraCleaner.fast()
```

### Se detiene inesperadamente
```javascript
// Reinicia desde donde se quedó
ultraCleaner.start()  // Continuará automáticamente
```

### Errores frecuentes
- Verifica tu **conexión a internet**
- **Refresca la página** y vuelve a intentar
- Usa el **modo normal** para mayor estabilidad

## 📈 Optimizaciones

### Tiempos Optimizados
- **Hover**: 50-100ms (detección de menús)
- **Click**: 300-600ms (evita doble clic)
- **Scroll**: 200-500ms (navegación entre videos)
- **Entre videos**: 100-300ms en modo rápido

### Rendimiento
- **~2-3 segundos** por video en modo rápido
- **~4-5 segundos** por video en modo normal
- **Progreso cada 100 videos** para no saturar la consola
- **Logs mínimos** en modo rápido para mayor velocidad

## 🏆 Ventajas vs Métodos Manuales

| Aspecto | Manual | Ultra Cleaner |
|---------|--------|---------------|
| **Velocidad** | 1 video/minuto | 20-30 videos/minuto |
| **Esfuerzo** | Alto (clic por clic) | Cero (automático) |
| **Precisión** | Humana | 98%+ automatizada |
| **Tiempo 100 videos** | ~2 horas | ~5-10 minutos |
| **Errores** | Posibles | Control automático |

## 💡 Consejos de Uso

### Para Mejores Resultados
1. **Usa modo rápido** si tienes buena conexión
2. **Ejecuta en horarios de poco tráfico** de TikTok
3. **Cierra otras pestañas** para liberar recursos
4. **Ten paciencia** con muchos videos (puede tomar tiempo)

### Personalización Avanzada
El script es modificable para ajustar:
- Tiempos de espera
- Frecuencia de reportes de progreso
- Métodos de detección de botones
- Selectores CSS específicos

## 📄 Licencia

Este proyecto es de código abierto. Úsalo bajo tu propia responsabilidad.

---

**⚡ ¡Disfruta de un perfil de TikTok limpio en minutos en lugar de horas!** 🎊