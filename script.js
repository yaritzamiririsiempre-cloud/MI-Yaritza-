// ===== CONTENIDO DE CADA CARPETA =====
const folderContents = {
    'carta-amor': `
        <div class="folder-content">
            <div class="content-seal">💌</div>
            <h2 class="content-heading">Para mi Yaritza</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            <p>Esta web está inspirada directamente en ti. Cada color, cada palabra, cada detalle... todo es porque pensaba en ti mientras la hacía.</p>
            <p>Eres mi <strong>Yasu</strong>, mi amor bonito, mi chica favorita. Y quiero que leas cada una de estas cartas con el corazón, porque cada palabra es verdadera.</p>
            <p>Te amo 3 millones. 💕</p>
            <div class="signature">
                <p>— Con todo mi amor</p>
                <p class="signature-name">Jesús ♡</p>
            </div>
        </div>
    `,
    'historia': `
        <div class="folder-content">
            <div class="content-seal">📖</div>
            <h2 class="content-heading">Nuestra Historia</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            
            <div class="story-chapter">
                <h3>🏕️ El campamento</h3>
                <p>La primera vez que pude conocerte fue cuando estuvimos en el campamento. Pude ver a una chica muy linda, la cual parecía muy madura y muy inteligente a simple vista. Nunca me acerqué a ti porque Andy gustaba de ti y yo tenía miedo de eso.</p>
            </div>

            <div class="story-chapter">
                <h3>🎮 La conexión</h3>
                <p>Sinceramente yo quería hablar contigo solamente para decirte que Andy quería hablar contigo... pero en realidad nunca fue así y sucedió otra cosa.</p>
                <p>Realmente me he enamorado mucho de ti desde el primer momento que empezamos a jugar <strong>Roblox</strong>, desde el momento que empezamos a hablar, a jugar más, a divertirnos. Me gusta cómo conecté contigo desde esos momentos.</p>
            </div>

            <div class="story-chapter">
                <h3>💭 Los momentos difíciles</h3>
                <p>Sé que hubo tiempos en los cuales nos alejábamos y pasaron muchas cosas, pero aún así siempre me gustaste y no podría sacarte de mi mente nunca.</p>
                <p>Siempre me pregunté: ¿por qué Yaritza dejó de hablar? ¿Por qué un día antes me había dicho que quiere algo conmigo y al día siguiente ya no me hablaba? Realmente yo estaba confundido. Pero acepté y ya.</p>
            </div>

            <div class="story-chapter">
                <h3>🌅 El reencuentro</h3>
                <p>No esperaba verte en el campamento, pero gracias a Dios que sí pude verte y pude hablarte de nuevo. Pudimos conectar aún más.</p>
                <p>Realmente agradezco mucho tus gustos que compartiste conmigo, porque gracias a eso pude amar ese <strong>helado de sándwich</strong> que siempre comemos porque es muy rico, y siempre me recuerda a ti. 🍦</p>
            </div>

            <div class="story-chapter">
                <h3>💕 Hoy y siempre</h3>
                <p>Te amo mucho de una y de otra manera. También te agradezco por todos los momentos que hemos jugado <strong>Free</strong>, como nos hemos conocido poco a poco.</p>
                <p>Sé que tal vez nos faltó mucha comunicación al comienzo de año, pero esta vez quiero hacer las cosas bien contigo y quiero darte todo mi amor.</p>
            </div>
        </div>
    `,
    'cantares': `
        <div class="folder-content">
            <div class="content-seal">🌹</div>
            <h2 class="content-heading">Cantares para ti</h2>
            <p class="content-intro">Cada versículo me recuerda a ti, Yaritza...</p>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="verse-card">
                <div class="verse-num">1</div>
                <blockquote>"¡Qué hermosa eres, amada mía! ¡Qué hermosa eres! Tus ojos son como palomas."</blockquote>
                <cite>— Cantares 1:15</cite>
                <p class="verse-meaning"><strong>Por qué te representa:</strong> Porque eres hermosa, Yaritza. Tienes unos ojos hermosos que me cautivan cada vez que te veo. Eres mi amada y para mí eres la más hermosa de todas.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">2</div>
                <blockquote>"Me llevó a la sala del banquete, y su bandera sobre mí es amor."</blockquote>
                <cite>— Cantares 2:4</cite>
                <p class="verse-meaning"><strong>Por qué te representa:</strong> Porque desde que te conocí, el amor es la bandera que me guía. Cada momento contigo es como un banquete, algo especial que quiero disfrutar siempre.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">3</div>
                <blockquote>"Toda tú eres hermosa, amada mía, y en ti no hay defecto."</blockquote>
                <cite>— Cantares 4:7</cite>
                <p class="verse-meaning"><strong>Por qué te representa:</strong> Porque eres perfecta para mí. Guapa, churra, maravillosa. No tienes defectos a mis ojos, eres perfecta tal y como eres.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">4</div>
                <blockquote>"Has cautivado mi corazón, hermana mía, novia mía; con una sola mirada tuya, con una sola joya de tu collar."</blockquote>
                <cite>— Cantares 4:9</cite>
                <p class="verse-meaning"><strong>Por qué te representa:</strong> Porque desde el primer momento cautivaste mi corazón. Con una sola mirada tuya ya estaba enamorado. No necesité más que eso.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">5</div>
                <blockquote>"Levántate, ven, amada mía, hermosa mía, y ven. Porque he aquí, ha pasado el invierno, se ha mudado, la lluvia se fue; se han mostrado las flores en la tierra."</blockquote>
                <cite>— Cantares 2:10-12</cite>
                <p class="verse-meaning"><strong>Por qué te representa:</strong> Porque después de los momentos difíciles, del invierno en el que nos alejamos, ahora florecemos de nuevo. Quiero que vengas, que estés conmigo, porque mi primavera eres tú.</p>
            </div>

            <div class="verse-card">
                <div class="verse-num">6</div>
                <blockquote>"Las muchas aguas no pueden apagar el amor, ni los ríos pueden anegarlo."</blockquote>
                <cite>— Cantares 8:7</cite>
                <p class="verse-meaning"><strong>Por qué te representa:</strong> Porque ni la distancia, ni el tiempo, ni los malentendidos pudieron apagar lo que siento por ti. Mi amor por ti es más fuerte que todo.</p>
            </div>
        </div>
    `,
    'cualidades': `
        <div class="folder-content">
            <div class="content-seal">✨</div>
            <h2 class="content-heading">Lo que amo de ti</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="quality-group">
                <h3>💖 Por cómo eres</h3>
                <div class="quality-item"><span>🌸</span><p>Eres <strong>hermosa y guapa</strong>, la chica más linda que he conocido.</p></div>
                <div class="quality-item"><span>💎</span><p>Eres <strong>churra y perfecta</strong>, maravillosa en todo sentido.</p></div>
                <div class="quality-item"><span>👁️</span><p>Tienes unos <strong>ojos hermosos</strong> que me cautivan.</p></div>
                <div class="quality-item"><span>😄</span><p>Amo <strong>tu humor</strong>, me encanta cómo haces reír a los demás.</p></div>
                <div class="quality-item"><span>🚿</span><p>Me gusta que <strong>te bañas</strong> (sí, eso también me gusta de ti 😊).</p></div>
            </div>

            <div class="quality-group">
                <h3>🧠 Por tu inteligencia</h3>
                <div class="quality-item"><span>📚</span><p>Te gusta <strong>leer mucho</strong>, eso te hace increíble.</p></div>
                <div class="quality-item"><span>🗣️</span><p><strong>Hablas muy bien</strong> y te desenvuelves con facilidad.</p></div>
                <div class="quality-item"><span>⚖️</span><p><strong>Analizas muchos casos fácilmente</strong>, por eso vas a ser una gran abogada.</p></div>
                <div class="quality-item"><span>💬</span><p>Te gusta <strong>debatir</strong>, eres muy inteligente y responsable.</p></div>
            </div>

            <div class="quality-group">
                <h3>🙏 Por tu fe</h3>
                <div class="quality-item"><span>✝️</span><p>Eres <strong>fiel a Dios</strong> y eso te hace aún más hermosa.</p></div>
                <div class="quality-item"><span>🕊️</span><p><strong>Amas a Dios</strong> y eso es lo más bonito de ti.</p></div>
            </div>

            <div class="quality-group">
                <h3>💪 Por tu carácter</h3>
                <div class="quality-item"><span>🔥</span><p>Eres <strong>perseverante y persistente</strong> en lo que te propones.</p></div>
                <div class="quality-item"><span>🌟</span><p>Eres muy <strong>inteligente</strong> y muchas cosas más.</p></div>
                <div class="quality-item"><span>🎯</span><p>Eres <strong>responsable</strong> y cumplida en todo lo que haces.</p></div>
            </div>
        </div>
    `,
    'personalidad': `
        <div class="folder-content">
            <div class="content-seal">🎭</div>
            <h2 class="content-heading">Tu personalidad única</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="personality-quote">
                "Yaritza es Yaritza: una chica que puede pasar de estar renegando a estar riéndose de cualquier tontería"
            </div>

            <div class="personality-trait">
                <h3>😄 Divertida y espontánea</h3>
                <p>Eres de esas personas que pueden hablar durante horas, hacer reír a los demás y convertir cualquier conversación en algo entretenido. Te encanta conocer gente nueva y hacer que los demás se diviertan.</p>
            </div>

            <div class="personality-trait">
                <h3>🔥 De carácter fuerte</h3>
                <p>Puedes molestarse rápidamente, eres impaciente, sarcástica, algo renegona y a veces un poquito insoportable. Cuando algo te incomoda, puedes tomar distancia. ¡Y eso también me gusta de ti!</p>
            </div>

            <div class="personality-trait">
                <h3>💕 Sensible y cariñosa</h3>
                <p>Detrás de esa personalidad tan espontánea hay una chica muy sensible, dulce y cariñosa. Te encantan los abrazos, los pides cada vez que puedes y disfrutas muchísimo las muestras de cariño.</p>
            </div>

            <div class="personality-trait">
                <h3>🗣️ Conversadora</h3>
                <p>Te gusta hablar hasta por los codos, hacer bromas, compartir tus pensamientos y sentirte parte de un grupo. No siempre tienes el mismo humor, pero eso no significa que no tengas un corazón cariñoso.</p>
            </div>

            <div class="personality-trait">
                <h3>🌸 Alegre y sonriente</h3>
                <p>Tienes una parte muy alegre, sonriente y afectuosa que te caracteriza. Te gusta que se rían contigo, nunca de ti, porque disfrutas mucho compartir momentos y hacer que los demás se diviertan.</p>
            </div>

            <div class="personality-trait">
                <h3>👶 Tierna con los niños</h3>
                <p>Te gustan mucho los niños y trabajas como niñera. Incluso cuando los pequeños pueden hacer travesuras o ponerte a prueba, disfrutas estar con ellos. Eso dice mucho de tu corazón.</p>
            </div>

            <div class="personality-trait">
                <h3>🤝 Valora las amistades verdaderas</h3>
                <p>Valoras sentirte querida, acompañada y comprendida. Te gusta el cariño sincero, las amistades verdaderas y las personas con quienes puedes ser tú misma sin tener que fingir otra personalidad.</p>
            </div>

            <div class="personality-quote">
                "No eres perfecta, tampoco pretendes serlo. Tienes virtudes, defectos, sueños, gustos particulares y una personalidad llena de contrastes. Y precisamente esa mezcla es lo que te hace especial."
            </div>
        </div>
    `,
    'derecho': `
        <div class="folder-content">
            <div class="content-seal">⚖️</div>
            <h2 class="content-heading">Tu futuro en Derecho</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="derecho-intro">
                <p class="big-quote">"Quiere estudiar Derecho y eso lo logrará"</p>
            </div>

            <div class="derecho-reasons">
                <div class="reason-item">
                    <span class="reason-icon">🗣️</span>
                    <div>
                        <h4>Hablas muy bien</h4>
                        <p>Tienes una forma de expresarte que cautiva. Sabes usar las palabras perfectas en el momento perfecto.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">🎭</span>
                    <div>
                        <h4>Te desenvuelves bien</h4>
                        <p>En cualquier situación sabes cómo actuar, cómo responder, cómo salir adelante. Eso es de una gran abogada.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">🔍</span>
                    <div>
                        <h4>Analizas casos fácilmente</h4>
                        <p>Tu mente es brillante para analizar situaciones. Puedes ver detalles que otros no ven.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">📖</span>
                    <div>
                        <h4>Te gusta leer mucho</h4>
                        <p>Un buen abogado necesita leer, y a ti te encanta. Eso te da una ventaja enorme.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">💬</span>
                    <div>
                        <h4>Te gusta debatir</h4>
                        <p>Sabes defender tus ideas con argumentos. Eso es esencial en el mundo del derecho.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">💪</span>
                    <div>
                        <h4>Eres perseverante</h4>
                        <p>Cuando te propones algo, lo logras. Eres persistente y no te rindes fácilmente.</p>
                    </div>
                </div>
                <div class="reason-item">
                    <span class="reason-icon">🌟</span>
                    <div>
                        <h4>Eres muy inteligente</h4>
                        <p>Y muchas cosas más. Tienes todo lo necesario para ser una abogada increíble.</p>
                    </div>
                </div>
            </div>

            <div class="derecho-message">
                <p>Vas a lograrlo, Yaritza. Y yo estaré ahí para apoyarte en cada paso del camino. ⚖️💕</p>
            </div>
        </div>
    `,
    'gustos': `
        <div class="folder-content">
            <div class="content-seal">🦄</div>
            <h2 class="content-heading">Tus gustos favoritos</h2>
            <div class="content-divider">✦ ♡ ✦</div>

            <div class="gustos-section">
                <h3>🎨 Tus colores</h3>
                <div class="color-circles">
                    <div class="color-circle pink"><span>Rosado</span></div>
                    <div class="color-circle white-c"><span>Blanco</span></div>
                    <div class="color-circle burgundy"><span>Borgoña</span></div>
                    <div class="color-circle blue-c"><span>Azul</span></div>
                    <div class="color-circle purple-c"><span>Morado</span></div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>✨ Cosas que amas</h3>
                <div class="gustos-grid">
                    <div class="gusto-item"><span>⭐</span><p>Estrellas</p></div>
                    <div class="gusto-item"><span>🌅</span><p>Atardeceres</p></div>
                    <div class="gusto-item"><span>🌹</span><p>Rosas</p></div>
                    <div class="gusto-item"><span>🦄</span><p>Unicornios</p></div>
                    <div class="gusto-item"><span>🐴</span><p>Ponis</p></div>
                    <div class="gusto-item"><span>🐶</span><p>Snoopy</p></div>
                    <div class="gusto-item"><span>🐱</span><p>Pusheen</p></div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🍜 Comida favorita</h3>
                <div class="food-highlight">
                    <span class="food-emoji">🥢</span>
                    <h4>Chaufa</h4>
                    <p>¡Tienes hambre a cualquier hora!</p>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🎵 Música favorita</h3>
                <div class="music-list">
                    <div class="music-item">🎤 Rauw Alejandro</div>
                    <div class="music-item">🎵 Álvaro Díaz</div>
                    <div class="music-item">🐰 Bad Bunny</div>
                    <div class="music-item">💖 Mon Laferte</div>
                    <div class="music-item">🎶 Camilo</div>
                    <div class="music-item">💜 BTS</div>
                </div>
                <div class="special-song">
                    <p>⭐ Canción especial: <strong>"Macchu Picchu" - Camilo</strong></p>
                    <p>💜 Tu obsesión: <strong>Jungkook</strong></p>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🎮 Entretenimiento</h3>
                <div class="gustos-grid">
                    <div class="gusto-item"><span>📺</span><p>Animes románticos</p></div>
                    <div class="gusto-item"><span>📚</span><p>Historias de amor</p></div>
                    <div class="gusto-item"><span>💕</span><p>Lecturas de romance</p></div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>🔢 Tus números</h3>
                <div class="numbers-display">
                    <div class="number-ball">4</div>
                    <div class="number-ball">8</div>
                </div>
            </div>

            <div class="gustos-section">
                <h3>💕 Pasatiempos</h3>
                <div class="hobbies-grid">
                    <div class="hobby-item">😴 Dormir</div>
                    <div class="hobby-item">🍜 Comer</div>
                    <div class="hobby-item">🏐 Vóley</div>
                    <div class="hobby-item">📚 Leer</div>
                    <div class="hobby-item">🎧 Música</div>
                    <div class="hobby-item">🌅 Atardeceres</div>
                    <div class="hobby-item">⭐ Estrellas</div>
                    <div class="hobby-item">🤗 Abrazos</div>
                </div>
            </div>
        </div>
    `,
    'te-amo': `
        <div class="folder-content">
            <div class="content-seal" style="font-size: 80px;">💕</div>
            <h2 class="content-heading">Te amo, Yaritza</h2>
            <div class="content-divider">✦ ♡ ✦</div>
            
            <p class="big-love-text">Eres mi <strong>Yasu</strong>, ten en cuenta eso.</p>
            <p class="big-love-text">Eres mi <strong>amor bonito</strong>.</p>
            <p class="big-love-text">Eres mi <strong>chica favorita</strong>.</p>

            <div class="love-counter">
                <p class="counter-label">Te amo</p>
                <p class="counter-number" id="loveCounter">0</p>
                <p class="counter-label">veces ♡</p>
            </div>

            <p>Desde el campamento, desde Roblox, desde Free, desde cada momento... siempre fuiste tú. Y siempre serás tú.</p>

            <div class="final-hearts">
                <span>♡</span><span>♡</span><span>♡</span>
            </div>

            <div class="signature">
                <p>— Tu amor</p>
                <p class="signature-name">Jesús ♡</p>
                <p class="signature-date">Diciembre 2026</p>
            </div>
        </div>
    `
};

// ===== ELEMENTOS DEL DOM =====
const foldersGrid = document.getElementById('foldersGrid');
const expandedContent = document.getElementById('expandedContent');
const expandedInner = document.getElementById('expandedInner');
const backBtn = document.getElementById('backBtn');
const folderCards = document.querySelectorAll('.folder-card');

// ===== ABRIR CARPETA =====
folderCards.forEach(card => {
    card.addEventListener('click', () => {
        const folderId = card.dataset.folder;
        
        // Animación: levantar la carpeta seleccionada
        card.classList.add('lift');
        
        // Desvanecer las demás
        folderCards.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.classList.add('fade-out');
            }
        });
        
        // Después de la animación, mostrar contenido expandido
        setTimeout(() => {
            foldersGrid.classList.add('hidden');
            expandedContent.classList.add('active');
            expandedInner.innerHTML = folderContents[folderId];
            document.body.style.overflow = 'hidden';
            
            // Si es la carpeta "te amo", animar contador
            if (folderId === 'te-amo') {
                setTimeout(animateCounter, 600);
            }
            
            // Scroll al inicio
            expandedContent.scrollTop = 0;
        }, 500);
    });
});

// ===== CERRAR CARPETA (VOLVER) =====
backBtn.addEventListener('click', () => {
    expandedContent.classList.remove('active');
    document.body.style.overflow = '';
    
    setTimeout(() => {
        foldersGrid.classList.remove('hidden');
        
        // Quitar todas las animaciones
        folderCards.forEach(card => {
            card.classList.remove('lift', 'fade-out');
        });
    }, 100);
});

// ===== CREAR ESTRELLAS DE FONDO =====
function createStars() {
    const container = document.getElementById('starsBg');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        star.style.animationDelay = (Math.random() * 3) + 's';
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        container.appendChild(star);
    }
}

// ===== CREAR BRILLITOS =====
function createSparkles() {
    const container = document.getElementById('sparklesBg');
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle-dot');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (Math.random() * 4 + 3) + 's';
        sparkle.style.animationDelay = (Math.random() * 4) + 's';
        container.appendChild(sparkle);
    }
}

// ===== CREAR UNICORNIOS CAYENDO =====
function createUnicorns() {
    const container = document.getElementById('unicornsContainer');
    const unicorns = ['🦄', '🦄', '🦄', '🌸', '✨'];
    
    function spawnUnicorn() {
        const unicorn = document.createElement('div');
        unicorn.classList.add('falling-unicorn');
        unicorn.textContent = unicorns[Math.floor(Math.random() * unicorns.length)];
        unicorn.style.left = Math.random() * 100 + '%';
        unicorn.style.animationDuration = (Math.random() * 8 + 8) + 's';
        unicorn.style.fontSize = (Math.random() * 20 + 25) + 'px';
        container.appendChild(unicorn);
        
        setTimeout(() => {
            unicorn.remove();
        }, 16000);
    }
    
    // Crear unicornios iniciales
    for (let i = 0; i < 5; i++) {
        setTimeout(spawnUnicorn, i * 1500);
    }
    
    // Seguir creando unicornios
    setInterval(spawnUnicorn, 2500);
}

// ===== CONTADOR ANIMADO DE AMOR =====
let counterAnimated = false;

function animateCounter() {
    if (counterAnimated) return;
    counterAnimated = true;
    
    const counter = document.getElementById('loveCounter');
    if (!counter) return;
    
    const target = 3000000;
    const duration = 2500;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);
        
        counter.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = '3,000,000';
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// ===== EFECTO DE BRILLITOS AL HACER CLIC =====
document.addEventListener('click', (e) => {
    if (e.target.closest('.back-btn') || e.target.closest('.open-btn')) return;
    
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = ['✦', '✧', '♡', '✨', '🦄'][Math.floor(Math.random() * 5)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = (e.clientX + (Math.random() - 0.5) * 50) + 'px';
        sparkle.style.top = (e.clientY + (Math.random() - 0.5) * 50) + 'px';
        sparkle.style.color = ['#f48fb1', '#ce93d8', '#f8bbd0', '#ffffff', '#ff9ec7'][Math.floor(Math.random() * 5)];
        sparkle.style.fontSize = (Math.random() * 15 + 12) + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.transition = 'all 1s ease';
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.style.transform = `translateY(-70px) scale(0) rotate(${Math.random() * 360}deg)`;
            sparkle.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// ===== INICIALIZAR =====
createStars();
createSparkles();
createUnicorns();

// ===== MENSAJE EN CONSOLA =====
console.log('♡ Para Yaritza, mi chica favorita ♡');
console.log('Te amo 3,000,000 de veces — Jesús');
console.log('🦄 ✦ ✧ ✦ 🦄');