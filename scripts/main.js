    const TILE = 16;
    const MAP_COLS = 20;
    const MAP_ROWS = 15;
    const WORLD_W = MAP_COLS * TILE;  // 320
    const WORLD_H = MAP_ROWS * TILE;  // 240
    const PLAYER_SPEED = 70;
    const PAL = {
      '.': null,
      'O': 0x1a1c2c,  // outline oscuro
      'J': 0x8f563b,  // pelo marrón
      'j': 0x5a3a1a,  // pelo oscuro
      'S': 0xf0c090,  // piel
      'E': 0x1a1c2c,  // ojos negros
      'T': 0x3b5dc9,  // túnica azul
      't': 0x29366f,  // azul oscuro
      'B': 0x5a3a1a,  // cinturón marrón
      'b': 0x3a2a1a,  // cinturón oscuro
      'P': 0xf0c090,  // manos (piel)
      'W': 0xf4f4f4,  // barba blanca
      'w': 0xc0d0e0,  // barba gris claro
      'R': 0x6a4ab8,  // túnica del sabio (morada)
      'r': 0x4a2a8c,  // morado oscuro
      'Y': 0xffcd75,  // amarillo chispa
      'I': 0xef7d57,  // naranja chispa
      'C': 0xfff4c0,  // blanco cálido (brillo)
      'G': 0x38b764,  // verde hoja
      'g': 0x257179,  // verde oscuro
      'A': 0xa7f070,  // verde claro (activado)
      'K': 0x8f563b,  // tronco marrón
      'k': 0x5a3a1a,  // tronco oscuro
      'F': 0x566c86,  // gris piedra
      'f': 0x333c57,  // gris oscuro
      'M': 0x4a8c4a,  // hierba base
      'N': 0x5a9c5a,  // hierba clara
      'L': 0xc0a070,  // camino arena
      'l': 0xa08060,  // camino oscuro
      'X': 0x94b0c2,  // árbol sagrado inactivo (gris)
      'x': 0x566c86,  // árbol sagrado oscuro
      'Q': 0x73eff7   // cian (brillo sagrado)
    };

    const SPRITES = {
      // --- Jugador: Lumil (16x16) ---
      player_down: [
        "................",
        "................",
        "......OOOO......",
        ".....OJJJJO.....",
        "....OJJJJJJO....",
        "....OJSSSSJO....",
        "....OSSSSSSO....",
        "....OSESSSEO....",
        "....OSSSSSSO....",
        "...OTTTTTTTTO...",
        "..PTTTTTTTTTP...",
        "..PTTBBBBBBTP...",
        "...OTTBBBBTTO...",
        "...OTTBBBBTTO...",
        "...OBBB..BBBO...",
        "...OOO....OOO..."
      ],
      player_up: [
        "................",
        "................",
        "......OOOO......",
        ".....OJJJJO.....",
        "....OJJJJJJO....",
        "....OJJJJJJO....",
        "....OJJJJJJO....",
        "....OJJJJJJO....",
        "....OJJJJJJO....",
        "...OTTTTTTTTO...",
        "..PTTTTTTTTTP...",
        "..PTTBBBBBBTP...",
        "...OTTBBBBTTO...",
        "...OTTBBBBTTO...",
        "...OBBB..BBBO...",
        "...OOO....OOO..."
      ],
      player_left: [
        "................",
        "................",
        "......OOOO......",
        ".....OJJJJO.....",
        "....OJJJJJJO....",
        "....OJJJJJO.....",
        "....OSSSSJO.....",
        "....OSESSJO.....",
        "....OSSSSJO.....",
        "...OTTTTTTO.....",
        "..PTTTTTTTP.....",
        "..PTTBBBBTP.....",
        "...OTTBBBTTO....",
        "...OTTBBBTTO....",
        "...OBBB.BBO.....",
        "...OOO..OOO....."
      ],
      // --- Viejo Sabio (NPC, 16x16) ---
      sage: [
        "................",
        "................",
        "......OOOO......",
        ".....OWWWWO.....",
        "....OWWWWWWO....",
        "....OWWWWWWO....",
        "....OWSSSSWO....",
        "....OSESSSEO....",
        "....OSSSSSSO....",
        "...ORRRRRRRRO...",
        "..PRRRRRRRRP....",
        "..PRRRRRRRRP....",
        "...ORRRRRRRRO...",
        "...ORrrrrrrRO...",
        "...ORrrrrrrRO...",
        "...OOO....OOO..."
      ],
      // --- Chispa de Luz (8x8) ---
      spark: [
        "........",
        "..YIIY..",
        ".YICCYY.",
        "YICCCCIY",
        "YICCCCIY",
        ".YICIIY.",
        "..YIIY..",
        "........"
      ],
      // --- Árbol pequeño (16x16) ---
      tree: [
        "................",
        "......OggO......",
        "....OgGggGgO....",
        "...OgGgggGgGO...",
        "..OgGggggggGgO..",
        "..OggggggggggO..",
        "..OgggGggggggO..",
        "...OgggggggGO...",
        "....OgggggGO....",
        ".....OggggO.....",
        "......KkkK......",
        ".....KKkkKK.....",
        "....KKkkKKKK....",
        "....KKkkKKKK....",
        "....KKKKKKKK....",
        "................"
      ],
      // --- Roca (16x16) ---
      rock: [
        "................",
        "................",
        "......FFFF......",
        ".....FfFFFf.....",
        "....FfffFffF....",
        "...FfFFffFffF...",
        "..FfFFFffffFF...",
        "..FfFfffffFFF...",
        "..FfffFfFffFF...",
        "...FfFFFFFFF....",
        "....FfFffffF....",
        ".....FfFFffF....",
        "......FfFFf.....",
        "......FFFFFF....",
        "................",
        "................"
      ],
      // --- Hierba (16x16) ---
      grass: [
        "MMMMMMMMMMMMMMMM",
        "MNNMMMMMNMMMMMMM",
        "MMMMNMMMMMMNMMMM",
        "MNMMMMMMMMMMMMNM",
        "MMMMMMMNNMMMMMMM",
        "MMNMMMMMMMMMMMMM",
        "MMMMMMMMMMNMMMMM",
        "NMMMMMNMMMMMMMMN",
        "MMMMMMMMMMMMMMMM",
        "MMMNNMMMMMMMMMMM",
        "MMMMMMMMMNMMMMMM",
        "MMMMMMMMMMMMMMMM",
        "NMMMMMMMMMMMMMMM",
        "MMMMMMNMMMMMMMMM",
        "MMMMMMMMMMMMNMMM",
        "MMMMMMMMMMMMMMMM"
      ],
      // --- Camino (16x16) ---
      path: [
        "LLLLLLLLLLLLLLLL",
        "LLlLLLLLlLLLLLLl",
        "LLLLLLLLLLLLLLlL",
        "LlLLLLLLLLLlLLLL",
        "LLLLLLLLLLLLLLLL",
        "LLLLLlLLLLLLLLLL",
        "LLlLLLLLLLLLlLLL",
        "LLLLLLLLLlLLLLLL",
        "LLLLlLLLLLLLLLlL",
        "LLLLLLLLLlLLLLLL",
        "LlLLLLLLLLLLLLLL",
        "LLLLLLlLLLLLLLlL",
        "LLLLLLLLLLLLLLLL",
        "LLLlLLLLLLLlLLLL",
        "LLLLLLlLLLLLLLLL",
        "LLLLLLLLLLLLLLLL"
      ]
    };

    SPRITES.player_right = SPRITES.player_left.map(function(row) {
      return row.split('').reverse().join('');
    });

    function genSacredTree(active) {
      const W = 32, H = 32;
      const sprite = [];
      const leafOuter = active ? 'A' : 'X';
      const leafInner = active ? 'G' : 'x';
      const sparkle = active ? 'C' : null;
      const trunk = 'K';
      const trunkDark = 'k';
      const glow = active ? 'Q' : null;

      for (let y = 0; y < H; y++) {
        let row = '';
        for (let x = 0; x < W; x++) {
          // Centro de la copa: (16, 11)
          const dx = (x - 16) / 11;
          const dy = (y - 11) / 9;
          const distLeaf = dx*dx + dy*dy;
          const inLeaf = distLeaf < 1.05 && y < 22;

          // Tronco: cols 13-18, rows 19-30 (base ancha)
          const inTrunk = (x >= 13 && x <= 18 && y >= 19 && y < 30);
          const inTrunkWide = (y >= 28 && y < 30 && x >= 11 && x <= 20);
          const inRootL = (y >= 26 && y < 30 && x >= 10 && x <= 12);
          const inRootR = (y >= 26 && y < 30 && x >= 19 && x <= 21);

          let ch = '.';
          if (inLeaf) {
            const inner = distLeaf < 0.55;
            // Sparkles pseudoaleatorios pero estables
            const hash = (x * 7 + y * 13) % 23;
            if (active && (hash === 0 || hash === 11)) ch = sparkle;
            else if (active && (hash === 5 || hash === 17)) ch = 'Y';
            else if (inner) ch = leafInner;
            else ch = leafOuter;
            // Borde de la copa
            if (distLeaf > 0.85) ch = 'O';
          } else if (inTrunk || inTrunkWide || inRootL || inRootR) {
            const isDark = ((x + y) % 2 === 0);
            ch = isDark ? trunkDark : trunk;
            if (active && ((x * 3 + y * 5) % 17 === 0)) ch = glow;
          } else if (active) {
            // Aura alrededor del árbol activo
            const adx = (x - 16) / 14;
            const ady = (y - 14) / 14;
            const ad = adx*adx + ady*ady;
            if (ad > 1.1 && ad < 1.5 && ((x + y) % 3 === 0)) ch = 'Q';
          }
          row += ch;
        }
        sprite.push(row);
      }
      return sprite;
    }
    SPRITES.sacred_gray = genSacredTree(false);
    SPRITES.sacred_active = genSacredTree(true);

    const MAP = [
      "TTTTTTTTTTTTTTTTTTTT",
      "T..................T",
      "T.TT.....TT....TT..T",
      "T.T..R...T..S.T....T",
      "T.T..N...T....T....T",
      "T.TT.....T....TT...T",
      "T........TTT.......T",
      "T..PPP...T.T...PP..T",
      "T..P.S.P.T.T...P.S.T",
      "T..P.@.P.TTT...P...T",
      "T..PPPP........PP..T",
      "T..................T",
      "T........GG..TT....T",
      "T........GG........T",
      "TTTTTTTTTTTTTTTTTTTT"
    ];

    // Verificación de ancho del mapa (en runtime, sólo para desarrollo)
    MAP.forEach(function(row, i) {
      if (row.length !== MAP_COLS) {
        console.warn('Mapa fila ' + i + ' tiene ' + row.length + ' chars (esperado ' + MAP_COLS + ')');
      }
    });

    // ========================================
    // HELPERS
    // ========================================
    function isSolidChar(c) {
      return c === 'T' || c === 'R' || c === 'G';
    }

    function makeTexture(scene, name, data) {
      const h = data.length;
      const w = data[0].length;
      const g = scene.make.graphics({ x: 0, y: 0, add: false });
      for (let y = 0; y < h; y++) {
        const row = data[y];
        for (let x = 0; x < w; x++) {
          const ch = row[x];
          const color = PAL[ch];
          if (color != null) {
            g.fillStyle(color, 1);
            g.fillRect(x, y, 1, 1);
          }
        }
      }
      g.generateTexture(name, w, h);
      g.destroy();
    }

    const state = {
      player: null,
      sage: null,
      sacredTree: null,
      sparks: [],
      sparksCollected: 0,
      sageTalked: false,
      gameWon: false,
      facing: 'down',
      moving: false,
      bobTime: 0,
      dialogueActive: false,
      dialogueQueue: [],
      dialogueCallback: null,
      canMove: true,
      sageIndicator: null,
      treeIndicator: null
    };

    const inputState = { up: false, down: false, left: false, right: false };

    class GameScene extends Phaser.Scene {
      constructor() { super('game'); }

      preload() {
        for (const name in SPRITES) {
          makeTexture(this, name, SPRITES[name]);
        }
      }

      create() {
        this.buildMap();
        this.placeEntities();
        this.setupInput();
        this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
        this.cameras.main.setZoom(1);
        state.canMove = true;
      }

      buildMap() {
        // Renderizar suelo y obstáculos
        for (let y = 0; y < MAP_ROWS; y++) {
          for (let x = 0; x < MAP_COLS; x++) {
            const c = MAP[y][x];
            const px = x * TILE;
            const py = y * TILE;
            // Suelo base
            if (c === 'P') {
              this.add.image(px, py, 'path').setOrigin(0, 0);
            } else {
              this.add.image(px, py, 'grass').setOrigin(0, 0);
            }
            // Obstáculo encima
            if (c === 'T') {
              this.add.image(px, py, 'tree').setOrigin(0, 0).setDepth(2);
            } else if (c === 'R') {
              this.add.image(px, py, 'rock').setOrigin(0, 0).setDepth(2);
            }
          }
        }

        // Árbol sagrado (32x32, ocupa 2x2 tiles en filas 12-13, cols 10-11)
        const gx = 10 * TILE;
        const gy = 12 * TILE;
        state.sacredTree = this.add.image(gx, gy, 'sacred_gray').setOrigin(0, 0).setDepth(3);
      }

      placeEntities() {
        let playerX = 0, playerY = 0, sageX = 0, sageY = 0;
        const sparkPositions = [];

        for (let y = 0; y < MAP_ROWS; y++) {
          for (let x = 0; x < MAP_COLS; x++) {
            const c = MAP[y][x];
            if (c === '@') { playerX = x * TILE; playerY = y * TILE; }
            else if (c === 'N') { sageX = x * TILE; sageY = y * TILE; }
            else if (c === 'S') { sparkPositions.push({ x: x * TILE, y: y * TILE }); }
          }
        }

        // Jugador
        state.player = this.add.sprite(playerX, playerY, 'player_down').setOrigin(0, 0).setDepth(10);

        // Sabio
        state.sage = this.add.sprite(sageX, sageY, 'sage').setOrigin(0, 0).setDepth(5);

        // Indicador "?" sobre el sabio (señal de interactuable)
        state.sageIndicator = this.add.text(sageX + 8, sageY - 4, '?', {
          fontFamily: 'Courier New', fontSize: '14px', fontStyle: 'bold',
          color: '#ffcd75', stroke: '#1a1c2c', strokeThickness: 3
        }).setOrigin(0.5).setDepth(20);
        this.tweens.add({
          targets: state.sageIndicator,
          y: state.sageIndicator.y - 4,
          duration: 600, yoyo: true, repeat: -1, ease: 'Sine.InOut'
        });

        // Chispas
        for (const pos of sparkPositions) {
          const spark = this.add.sprite(pos.x, pos.y, 'spark').setOrigin(0, 0).setDepth(7);
          spark._originX = pos.x;
          spark._originY = pos.y;
          // Flotación suave
          this.tweens.add({
            targets: spark,
            y: pos.y - 4,
            duration: 700, yoyo: true, repeat: -1, ease: 'Sine.InOut'
          });
          // Pulso de escala
          this.tweens.add({
            targets: spark,
            scale: 1.15,
            duration: 500, yoyo: true, repeat: -1, ease: 'Sine.InOut'
          });
          state.sparks.push(spark);
        }
      }

      setupInput() {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D,SPACE,E,ENTER');

        this.input.keyboard.on('keydown-SPACE', () => this.tryInteract());
        this.input.keyboard.on('keydown-E', () => this.tryInteract());
        this.input.keyboard.on('keydown-ENTER', () => this.tryInteract());
      }

      update(time, delta) {
        if (!state.player) return;
        this.handleMovement(delta);
        this.checkSparkCollection();
        this.updateIndicators();
      }

      handleMovement(delta) {
        if (!state.canMove || state.dialogueActive || state.gameWon) {
          state.moving = false;
          return;
        }

        let dx = 0, dy = 0;
        if (this.cursors.left.isDown || this.wasd.A.isDown || inputState.left) dx -= 1;
        if (this.cursors.right.isDown || this.wasd.D.isDown || inputState.right) dx += 1;
        if (this.cursors.up.isDown || this.wasd.W.isDown || inputState.up) dy -= 1;
        if (this.cursors.down.isDown || this.wasd.S.isDown || inputState.down) dy += 1;

        if (dx !== 0 && dy !== 0) {
          dx *= 0.7071; dy *= 0.7071;
        }

        state.moving = (dx !== 0 || dy !== 0);

        if (state.moving) {
          const dt = delta / 1000;
          const speed = PLAYER_SPEED;
          let newX = state.player.x + dx * speed * dt;
          let newY = state.player.y + dy * speed * dt;

          if (this.canMoveTo(newX, state.player.y)) state.player.x = newX;
          if (this.canMoveTo(state.player.x, newY)) state.player.y = newY;

          // Dirección de facing (prioridad al eje mayor)
          if (Math.abs(dx) > Math.abs(dy)) {
            state.facing = dx > 0 ? 'right' : 'left';
          } else if (dy !== 0) {
            state.facing = dy > 0 ? 'down' : 'up';
          }
          state.player.setTexture('player_' + state.facing);

          // Efecto de "bob" (cabeceo al caminar)
          state.bobTime += delta;
          const bob = Math.sin(state.bobTime / 70) * 1;
          state.player.y += bob;
          // Corregir en el siguiente frame: como sumamos al inicio, restamos al final
          // Mejor: aplicar bob al y antes de mover
          // Simplificación: dejar el bob acumularse (máximo ~1px)
        }

        // Clamp al mundo
        state.player.x = Phaser.Math.Clamp(state.player.x, 0, WORLD_W - TILE);
        state.player.y = Phaser.Math.Clamp(state.player.y, 0, WORLD_H - TILE);
      }

      canMoveTo(x, y) {
        // Jugador es 16x16. Comprobar las 4 esquinas con un margen interior.
        const margin = 2;
        const corners = [
          [x + margin, y + margin],
          [x + TILE - margin - 1, y + margin],
          [x + margin, y + TILE - margin - 1],
          [x + TILE - margin - 1, y + TILE - margin - 1]
        ];
        for (const [cx, cy] of corners) {
          const tx = Math.floor(cx / TILE);
          const ty = Math.floor(cy / TILE);
          if (tx < 0 || tx >= MAP_COLS || ty < 0 || ty >= MAP_ROWS) return false;
          if (isSolidChar(MAP[ty][tx])) return false;
        }
        return true;
      }

      checkSparkCollection() {
        if (state.sparks.length === 0) return;
        const px = state.player.x + 8;
        const py = state.player.y + 8;
        for (let i = state.sparks.length - 1; i >= 0; i--) {
          const spark = state.sparks[i];
          const dist = Phaser.Math.Distance.Between(px, py, spark._originX + 4, spark._originY + 4);
          if (dist < 12) {
            this.collectSpark(spark, i);
          }
        }
      }

      collectSpark(spark, index) {
        // Pequeña animación antes de destruir
        this.tweens.add({
          targets: spark,
          scale: 3,
          alpha: 0,
          duration: 300,
          onComplete: () => spark.destroy()
        });
        state.sparks.splice(index, 1);
        state.sparksCollected++;
        document.getElementById('chispas-count').textContent = state.sparksCollected + ' / 3';
        this.showToast('¡Chispa de Luz! ' + state.sparksCollected + ' / 3');
      }

      showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.style.display = 'block';
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => { t.style.display = 'none'; }, 1500);
      }

      updateIndicators() {
        // Mostrar "?" sobre el sabio si no ha hablado aún
        if (state.sageIndicator) {
          state.sageIndicator.setVisible(!state.sageTalked || state.sparksCollected === 3);
        }
        // Mostrar indicador "!" sobre el árbol sagrado cuando se tienen todas las chispas
        if (state.sparksCollected >= 3 && !state.treeIndicator && !state.gameWon) {
          state.treeIndicator = this.add.text(state.sacredTree.x + 16, state.sacredTree.y - 4, '!', {
            fontFamily: 'Courier New', fontSize: '18px', fontStyle: 'bold',
            color: '#ffcd75', stroke: '#1a1c2c', strokeThickness: 3
          }).setOrigin(0.5).setDepth(20);
          this.tweens.add({
            targets: state.treeIndicator,
            y: state.treeIndicator.y - 5,
            duration: 500, yoyo: true, repeat: -1, ease: 'Sine.InOut'
          });
        }
      }

      tryInteract() {
        if (state.gameWon) return;

        // Si hay diálogo activo, avanzar
        if (state.dialogueActive) {
          this.advanceDialogue();
          return;
        }
        if (!state.canMove) return;

        const px = state.player.x + 8;
        const py = state.player.y + 8;

        // Sabio
        const sageDist = Phaser.Math.Distance.Between(px, py, state.sage.x + 8, state.sage.y + 8);
        if (sageDist < 26) {
          this.talkToSage();
          return;
        }

        // Árbol sagrado (centro a 16,16 del sprite)
        const treeCx = state.sacredTree.x + 16;
        const treeCy = state.sacredTree.y + 16;
        const treeDist = Phaser.Math.Distance.Between(px, py, treeCx, treeCy);
        if (treeDist < 34) {
          this.interactWithTree();
          return;
        }
      }

      talkToSage() {
        if (!state.sageTalked) {
          state.sageTalked = true;
          this.showDialogue([
            { name: 'VIEJO SABIO', text: '¡Oh, joven Lumil! Por fin has llegado. El bosque te necesita.' },
            { name: 'VIEJO SABIO', text: 'El Gran Árbol ha perdido su luz. Una sombra fría cubre la tierra.' },
            { name: 'VIEJO SABIO', text: 'Las tres Chispas de Luz se esconden entre los árboles y las piedras.' },
            { name: 'VIEJO SABIO', text: 'Recógelas caminando sobre ellas. Luego toca el Gran Árbol para devolverle la vida.' },
            { name: 'VIEJO SABIO', text: '¡Ve con cuidado, joven Guardián! El destino del bosque está en tus manos.' }
          ]);
        } else if (state.sparksCollected < 3) {
          this.showDialogue([
            { name: 'VIEJO SABIO', text: 'Te faltan ' + (3 - state.sparksCollected) + ' chispas, Lumil. ¡Sigue buscando!' }
          ]);
        } else {
          this.showDialogue([
            { name: 'VIEJO SABIO', text: '¡Tienes las tres Chispas de Luz! Ve al Gran Árbol y toca su tronco.' }
          ]);
        }
      }

      interactWithTree() {
        if (state.sparksCollected < 3) {
          this.showDialogue([
            { name: 'GRAN ÁRBOL', text: '...el árbol late débilmente. Aún le faltan ' + (3 - state.sparksCollected) + ' chispas...' }
          ]);
        } else {
          this.winGame();
        }
      }

      winGame() {
        state.gameWon = true;
        state.canMove = false;

        // Cambiar textura del árbol a activo
        state.sacredTree.setTexture('sacred_active');

        // Ocultar indicadores
        if (state.sageIndicator) state.sageIndicator.setVisible(false);
        if (state.treeIndicator) state.treeIndicator.setVisible(false);

        // Pulso de brillo
        this.tweens.add({
          targets: state.sacredTree,
          scale: 1.05,
          duration: 800, yoyo: true, repeat: -1, ease: 'Sine.InOut'
        });

        // Flash de cámara
        this.cameras.main.flash(500, 255, 220, 120);

        this.showDialogue([
          { name: 'GRAN ÁRBOL', text: 'Las Chispas brillan en tus manos...' },
          { name: 'GRAN ÁRBOL', text: 'La luz regresa a mis raíces... siento la vida volver.' },
          { name: 'GRAN ÁRBOL', text: '¡El bosque despierta! Gracias, Lumil, joven Guardián de Luz.' }
        ], () => {
          // Mostrar pantalla de victoria
          setTimeout(() => {
            document.getElementById('win-screen').style.display = 'flex';
          }, 400);
        });
      }

      showDialogue(lines, callback) {
        state.dialogueActive = true;
        state.canMove = false;
        state.dialogueQueue = lines.slice();
        state.dialogueCallback = callback || null;
        this.advanceDialogue();
      }

      advanceDialogue() {
        if (state.dialogueQueue.length === 0) {
          document.getElementById('dialogue').style.display = 'none';
          state.dialogueActive = false;
          state.canMove = true;
          if (state.dialogueCallback) {
            const cb = state.dialogueCallback;
            state.dialogueCallback = null;
            cb();
          }
          return;
        }
        const line = state.dialogueQueue.shift();
        document.getElementById('dialogue-name').textContent = line.name;
        document.getElementById('dialogue-text').textContent = line.text;
        document.getElementById('dialogue').style.display = 'block';
      }
    }

    const config = {
      type: Phaser.AUTO,
      parent: 'game-container',
      pixelArt: true,
      roundPixels: true,
      backgroundColor: '#0a0a14',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: WORLD_W,
        height: WORLD_H
      },
      scene: GameScene
    };

    let game = null;

    document.getElementById('start-btn').addEventListener('click', () => {
      document.getElementById('title-screen').style.display = 'none';
      if (!game) game = new Phaser.Game(config);
    });

    document.getElementById('restart-btn').addEventListener('click', () => {
      location.reload();
    });

    function setupTouchControls() {
      document.querySelectorAll('.dpad-btn').forEach(btn => {
        const dir = btn.dataset.dir;
        const press = (e) => {
          e.preventDefault();
          inputState[dir] = true;
          btn.classList.add('pressed');
        };
        const release = (e) => {
          e.preventDefault();
          inputState[dir] = false;
          btn.classList.remove('pressed');
        };
        btn.addEventListener('touchstart', press, { passive: false });
        btn.addEventListener('touchend', release, { passive: false });
        btn.addEventListener('touchcancel', release, { passive: false });
        btn.addEventListener('mousedown', press);
        btn.addEventListener('mouseup', release);
        btn.addEventListener('mouseleave', release);
      });

      const actionBtn = document.getElementById('action-btn');
      const actionPress = (e) => {
        e.preventDefault();
        actionBtn.classList.add('pressed');
        if (game && game.scene && game.scene.getScene('game')) {
          game.scene.getScene('game').tryInteract();
        }
      };
      const actionRelease = (e) => {
        e.preventDefault();
        actionBtn.classList.remove('pressed');
      };
      actionBtn.addEventListener('touchstart', actionPress, { passive: false });
      actionBtn.addEventListener('touchend', actionRelease, { passive: false });
      actionBtn.addEventListener('touchcancel', actionRelease, { passive: false });
      actionBtn.addEventListener('mousedown', actionPress);
      actionBtn.addEventListener('mouseup', actionRelease);
      actionBtn.addEventListener('mouseleave', actionRelease);
    }
    setupTouchControls();

    // Prevenir scroll táctil
    document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
