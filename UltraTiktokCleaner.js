/**
 * Ultra TikTok Cleaner v1.0
 * Desarrollado por: Sager (Jerrydrone75)
 * 
 * Herramienta automatizada para eliminar TODOS los videos compartidos
 * de tu perfil de TikTok de forma rápida y eficiente.
 */

(function() {
    'use strict';
    
    class UltraTikTokCleaner {
        constructor() {
            this.isRunning = false;
            this.deleted = 0;
            this.errors = 0;
            this.processed = 0;
            this.fastMode = false;
            
            this.init();
        }
        
        init() {
            console.log('%c🚀 Ultra TikTok Cleaner v1.0', 
                       'color: #ff0050; font-size: 20px; font-weight: bold;');
            console.log('');
            
            this.showInstructions();
        }
        
        showInstructions() {
            console.log('📋 INSTRUCCIONES:');
            console.log('1. Estar DENTRO del primer video compartido');
            console.log('2. Ejecutar el comando deseado');
            console.log('');
            console.log('💡 Comandos:');
            console.log('  ultraCleaner.start()   - Eliminar todos (velocidad normal, con logs)');
            console.log('  ultraCleaner.fast()    - 🚀 Eliminar todos (súper rápido + silencioso)');
            console.log('  ultraCleaner.once()    - Eliminar solo el actual (Para probar si funciona)');
            console.log('  ultraCleaner.stop()    - Detener');
            console.log('');
        }
        
        async start() {
            const confirm = window.confirm(
                '¿Eliminar TODOS los videos compartidos?\n\n' +
                'El script eliminará el video actual y bajará al siguiente automáticamente.\n\n' +
                'Presiona OK para continuar.'
            );
            
            if (!confirm) {
                console.log('❌ Operación cancelada');
                return;
            }
            
            console.log('🚀 Iniciando limpieza...');
            console.log('⏹️ Para detener: ultraCleaner.stop()');
            console.log('');
            
            this.isRunning = true;
            this.deleted = 0;
            this.errors = 0;
            this.processed = 0;
            this.fastMode = false;
            
            await this.processAllVideos();
        }
        
        async fast() {
            const confirm = window.confirm(
                '🚀 MODO RÁPIDO + SILENCIOSO\n\n' +
                '• Tiempos mínimos ⚡\n' +
                '• Solo muestra: "Video X eliminado" ✅\n' +
                '• Máxima velocidad\n\n' +
                '¿Continuar?'
            );
            
            if (!confirm) {
                console.log('❌ Cancelado');
                return;
            }
            
            console.log('%c🚀 MODO RÁPIDO', 'color: #ff0050; font-size: 16px; font-weight: bold;');
            console.log('⏹️ Para detener: ultraCleaner.stop()');
            console.log('');
            
            this.isRunning = true;
            this.deleted = 0;
            this.errors = 0;
            this.processed = 0;
            this.fastMode = true;
            
            await this.processAllVideos();
            
            this.fastMode = false;
        }
        
        async once() {
            console.log('🧪 Eliminando video actual y bajando al siguiente...');
            
            const success = await this.deleteCurrentAndNext();
            
            if (success) {
                console.log('✅ Video eliminado y avanzado al siguiente');
            } else {
                console.log('❌ No se pudo eliminar el video actual');
            }
        }
        
        async processAllVideos() {
            while (this.isRunning) {
                if (!this.fastMode) {
                    console.log(`🎬 Procesando video ${this.processed + 1}...`);
                }
                
                const success = await this.deleteCurrentAndNext();
                
                if (success) {
                    this.deleted++;
                    console.log(`✅ Video ${this.processed + 1} eliminado`);
                } else {
                    this.errors++;
                    console.log(`❌ Error con video ${this.processed + 1}`);
                    
                    // Si falla, intentar bajar al siguiente de todas formas
                    await this.scrollToNext();
                }
                
                this.processed++;
                
                // Mostrar progreso cada 100 videos
                if (this.processed % 100 === 0) {
                    this.status();
                }
                
                // Pausa entre videos optimizada
                if (this.fastMode) {
                    await this.wait(this.randomDelay(100, 300)); // Ultra rápido
                } else {
                    await this.wait(this.randomDelay(600, 1200)); // Normal optimizado
                }
                
                // Verificar si llegamos al final (no hay más videos)
                if (await this.isAtEnd()) {
                    console.log('🏁 No hay más videos compartidos');
                    break;
                }
            }
            
            this.isRunning = false;
            this.showFinalReport();
        }
        
        async deleteCurrentAndNext() {
            try {
                // Paso 1: Eliminar el video actual
                const deleted = await this.deleteCurrentVideo();
                
                if (!deleted) {
                    return false;
                }
                
                // Paso 2: Scroll al siguiente video
                if (this.fastMode) {
                    await this.wait(200); // Ultra rápido
                } else {
                    await this.wait(500); // Normal optimizado
                }
                await this.scrollToNext();
                
                return true;
                
            } catch (error) {
                console.log(`❌ Error: ${error.message}`);
                return false;
            }
        }
        
        async deleteCurrentVideo() {
            if (!this.fastMode) {
                console.log('   🗑️ Buscando el botón de eliminar compartido...');
            }
            
            // Buscar el botón específico que nos proporcionaste
            const deleteButton = await this.findSpecificDeleteButton();
            
            if (deleteButton) {
                if (!this.fastMode) {
                    console.log('   ✅ Botón de eliminar encontrado!');
                }
                
                // Hacer hover primero para activar la opción
                this.simulateHover(deleteButton);
                await this.wait(this.fastMode ? 50 : 100);
                
                // Hacer clic en el botón (SOLO UNA VEZ)
                this.safeClick(deleteButton);
                
                // Pausa optimizada para evitar doble clic
                await this.wait(this.fastMode ? 300 : 600);
                
                // Confirmar si aparece diálogo de confirmación
                await this.confirmDeletion();
                
                // Pausa adicional optimizada
                await this.wait(this.fastMode ? 200 : 400);
                
                return true;
            }
            
            // Si no encontramos el botón específico, usar método de respaldo
            if (!this.fastMode) {
                console.log('   🔍 Botón específico no encontrado, buscando alternativas...');
            }
            
            return await this.tryBackupMethods();
        }
        
        async findSpecificDeleteButton() {
            // Buscar el span específico que nos proporcionaste
            const selectors = [
                'span.css-1dlmze7-5e6d46e3--IconWrapper',
                'span[class*="IconWrapper"]',
                'span[class*="css-1dlmze7"]',
                'span.e1br01au2'
            ];
            
            for (const selector of selectors) {
                const elements = document.querySelectorAll(selector);
                
                for (const element of elements) {
                    if (this.isElementVisible(element)) {
                        // Verificar que contenga el SVG con las características amarillas
                        const svg = element.querySelector('svg[viewBox="0 0 48 48"]');
                        if (svg) {
                            const path = svg.querySelector('path[fill="#FFC300"]');
                            if (path) {
                                return element;
                            }
                        }
                    }
                }
            }
            
            return null;
        }
        
        async tryBackupMethods() {
            // Método de respaldo: buscar por elementos comunes de TikTok
            const backupSelectors = [
                '[data-e2e*="more"]',
                '[data-e2e*="menu"]',
                'button[aria-label*="more"]',
                'button[aria-label*="Más"]',
                'svg[data-e2e*="more"]'
            ];
            
            for (const selector of backupSelectors) {
                const elements = document.querySelectorAll(selector);
                
                for (const element of elements) {
                    if (this.isElementVisible(element)) {
                        // Hacer hover para ver si aparece el menú
                        this.simulateHover(element);
                        await this.wait(this.fastMode ? 100 : 200);
                        
                        // Buscar la opción de eliminar después del hover
                        const deleteOption = this.findDeleteOption();
                        if (deleteOption) {
                            this.safeClick(deleteOption);
                            
                            // Pausa optimizada para evitar doble clic
                            await this.wait(this.fastMode ? 400 : 800);
                            
                            // Confirmar eliminación si es necesario
                            await this.confirmDeletion();
                            
                            return true;
                        }
                    }
                }
            }
            
            return false;
        }
        
        findDeleteOption() {
            const deleteTexts = [
                'Eliminar la publicación compartida',
                'Delete shared post',
                'Eliminar compartido',
                'Remove',
                'Delete'
            ];
            
            for (const text of deleteTexts) {
                const elements = document.querySelectorAll('*');
                
                for (const element of elements) {
                    if (element.textContent && 
                        element.textContent.trim().includes(text) &&
                        this.isElementVisible(element)) {
                        return element;
                    }
                }
            }
            
            return null;
        }
        
        async confirmDeletion() {
            // Buscar botón de confirmación si aparece un diálogo
            const confirmTexts = ['Confirmar', 'Confirm', 'Eliminar', 'Delete', 'Sí', 'Yes', 'OK'];
            
            await this.wait(this.fastMode ? 150 : 300);
            
            for (const text of confirmTexts) {
                const elements = document.querySelectorAll('button, div[role="button"], *');
                
                for (const element of elements) {
                    if (element.textContent && 
                        element.textContent.trim() === text &&
                        this.isElementVisible(element)) {
                        
                        if (!this.fastMode) {
                            console.log(`   ✅ Confirmando eliminación...`);
                        }
                        this.safeClick(element);
                        await this.wait(this.fastMode ? 200 : 400);
                        return;
                    }
                }
            }
        }
        
        async scrollToNext() {
            if (!this.fastMode) {
                console.log('   ⬇️ Bajando al siguiente video...');
            }
            
            // Método 1: Buscar el botón específico "Ir al siguiente video"
            const nextButton = this.findNextVideoButton();
            
            if (nextButton) {
                if (!this.fastMode) {
                    console.log('   ✅ Encontrado botón "Ir al siguiente video"');
                }
                this.safeClick(nextButton);
                await this.wait(this.fastMode ? 400 : 800);
                return true;
            }
            
            // Método 2: Flecha hacia abajo (como en TikTok móvil)
            if (!this.fastMode) {
                console.log('   🔄 Usando método alternativo: flecha hacia abajo');
            }
            document.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'ArrowDown',
                code: 'ArrowDown',
                keyCode: 40
            }));
            
            await this.wait(this.fastMode ? 200 : 500);
            
            // Método 3: Scroll hacia abajo
            window.scrollBy(0, window.innerHeight);
            await this.wait(this.fastMode ? 200 : 500);
            
            // Método 4: Page Down
            document.dispatchEvent(new KeyboardEvent('keydown', {
                key: 'PageDown',
                code: 'PageDown',
                keyCode: 34
            }));
            
            await this.wait(this.fastMode ? 100 : 300);
            
            return false;
        }
        
        findNextVideoButton() {
            // Buscar el botón específico que nos proporcionaste
            const selectors = [
                'button[data-e2e="arrow-right"]',
                'button[aria-label="Ir al siguiente video"]',
                'button[class*="StyledVideoSwitch"]',
                'button[class*="css-1tw7wj3"]',
                'button.e3pk5p66'
            ];
            
            for (const selector of selectors) {
                try {
                    const elements = document.querySelectorAll(selector);
                    
                    for (const element of elements) {
                        if (this.isElementVisible(element)) {
                            // Verificar que contenga el SVG con las características correctas
                            const svg = element.querySelector('svg[width="26"][height="26"]');
                            if (svg) {
                                return element;
                            }
                        }
                    }
                } catch (e) {
                    continue;
                }
            }
            
            return null;
        }
        
        // Funciones auxiliares
        
        wait(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
        
        randomDelay(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }
        
        isElementVisible(element) {
            if (!element) return false;
            
            const rect = element.getBoundingClientRect();
            const style = window.getComputedStyle(element);
            
            return rect.width > 0 && 
                   rect.height > 0 && 
                   style.display !== 'none' && 
                   style.visibility !== 'hidden' && 
                   style.opacity !== '0';
        }
        
        simulateHover(element) {
            if (!element) return;
            
            const events = ['mouseenter', 'mouseover'];
            
            events.forEach(eventType => {
                const event = new MouseEvent(eventType, {
                    view: window,
                    bubbles: true,
                    cancelable: true,
                    clientX: element.getBoundingClientRect().left + 5,
                    clientY: element.getBoundingClientRect().top + 5
                });
                element.dispatchEvent(event);
            });
        }
        
        safeClick(element) {
            if (!element) return false;
            
            try {
                // Solo UN clic - evitar doble clic que vuelve a compartir
                element.click();
                
                return true;
            } catch (error) {
                console.log(`⚠️ Error en click: ${error.message}`);
                
                // Solo si falla el click directo, intentar con evento
                try {
                    const clickEvent = new MouseEvent('click', {
                        view: window,
                        bubbles: true,
                        cancelable: true
                    });
                    element.dispatchEvent(clickEvent);
                    return true;
                } catch (error2) {
                    console.log(`⚠️ Error en evento click: ${error2.message}`);
                    return false;
                }
            }
        }
        
        async isAtEnd() {
            // Verificar si llegamos al final de los videos compartidos
            await this.wait(1000);
            
            // Buscar indicadores de que no hay más videos
            const endIndicators = [
                'No more videos',
                'No hay más videos',
                'End of results',
                'Fin de resultados'
            ];
            
            for (const indicator of endIndicators) {
                if (document.body.textContent.includes(indicator)) {
                    return true;
                }
            }
            
            return false;
        }
        
        stop() {
            this.isRunning = false;
            console.log('🛑 Proceso detenido por el usuario');
            this.showFinalReport();
        }
        
        status() {
            console.log('');
            console.log(`📊 Procesados: ${this.processed} | Eliminados: ${this.deleted} | Errores: ${this.errors}`);
            
            if (this.processed > 0) {
                const successRate = ((this.deleted / this.processed) * 100).toFixed(1);
                console.log(`📈 Éxito: ${successRate}%`);
            }
            console.log('');
        }
        
        showFinalReport() {
            console.log('');
            console.log('%c🎊 REPORTE FINAL', 'color: #00ff88; font-size: 16px; font-weight: bold;');
            console.log(`🎬 Total procesados: ${this.processed}`);
            console.log(`✅ Videos eliminados: ${this.deleted}`);
            console.log(`❌ Errores: ${this.errors}`);
            
            if (this.processed > 0) {
                const successRate = ((this.deleted / this.processed) * 100).toFixed(1);
                console.log(`📈 Tasa de éxito: ${successRate}%`);
            }
            
            console.log('');
            console.log('🎊 ¡Proceso completado!');
            
            if (this.errors > 0) {
                console.log('💡 Si hubo errores, algunos videos pueden requerir eliminación manual.');
            }
        }
    }
    
    // Crear instancia global
    window.ultraCleaner = new UltraTikTokCleaner();
    
    console.log('%c🚀 ULTRA CLEANER LISTO', 'color: #00ff88; font-size: 16px; font-weight: bold;');
    console.log('');
    
})();