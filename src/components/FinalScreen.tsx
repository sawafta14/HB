import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Heart, Sparkles, Award } from 'lucide-react';

interface FinalScreenProps {
  onReplay: () => void;
  audioEnabled: boolean;
}

interface DecorSpark {
  id: number;
  emoji: string;
  left: string;
  delay: number;
}

export default function FinalScreen({ onReplay }: FinalScreenProps) {
  const [decorSparks, setDecorSparks] = useState<DecorSpark[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Generate falling congratulations emoji streamers
  useEffect(() => {
    const list = Array.from({ length: 15 }).map((_, i) => {
      const emojis = ['🎈', '✨', '⭐', '🧁', '💖', '🎉', '🎁'];
      return {
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: `${10 + Math.random() * 80}%`,
        delay: Math.random() * 5
      };
    });
    setDecorSparks(list);
  }, []);

  // Comprehensive Live HTML5 Canvas Fireworks engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle definition
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
      decay: number;
      gravity: number;
      drag: number;
      size: number;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 5.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.color = color;
        this.alpha = 1;
        this.size = Math.random() * 3 + 1.2;
        this.decay = 0.01 + Math.random() * 0.014;
        this.gravity = 0.04;
        this.drag = 0.965;
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.globalAlpha = this.alpha;
        c.fillStyle = this.color;
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      update() {
        this.vx *= this.drag;
        this.vy *= this.drag;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }
    }

    // Rocket Firework definition
    class Rocket {
      x: number;
      y: number;
      tx: number; // target x
      ty: number; // target y
      vx: number;
      vy: number;
      color: string;
      size: number;
      trail: Array<{ x: number; y: number }>;

      constructor(sx: number, sy: number, tx: number, ty: number) {
        this.x = sx;
        this.y = sy;
        this.tx = tx;
        this.ty = ty;

        const dx = tx - sx;
        const dy = ty - sy;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const steps = 40 + Math.random() * 20;

        this.vx = dx / steps;
        this.vy = dy / steps;

        const colors = [
          '#fbbf24', '#f59e0b', '#ffffff', '#38bdf8', '#818cf8', 
          '#a78bfa', '#34d399', '#fca5a5'
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.size = 2.5;
        this.trail = [];
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.strokeStyle = this.color;
        c.lineWidth = 1.5;
        c.beginPath();
        if (this.trail.length > 0) {
          c.moveTo(this.trail[0].x, this.trail[0].y);
          for (let i = 1; i < this.trail.length; i++) {
            c.lineTo(this.trail[i].x, this.trail[i].y);
          }
        } else {
          c.moveTo(this.x, this.y);
        }
        c.lineTo(this.x, this.y);
        c.stroke();

        // Draw head rocket
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      update() {
        this.trail.push({ x: this.x, y: this.y });
        if (this.trail.length > 8) {
          this.trail.shift();
        }

        this.x += this.vx;
        this.y += this.vy;
      }

      hasArrived() {
        return this.vy >= 0 || this.y <= this.ty;
      }
    }

    let rockets: Rocket[] = [];
    let particles: Particle[] = [];

    const launchFirework = (tx: number, ty: number) => {
      const sx = canvas.width / 4 + Math.random() * (canvas.width / 2);
      const sy = canvas.height;
      rockets.push(new Rocket(sx, sy, tx, ty));
    };

    let autoTimer = 0;

    const gameLoop = () => {
      // Clear with exact `#0d0d0f` fade trail
      ctx.fillStyle = 'rgba(13, 13, 15, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      autoTimer++;
      if (autoTimer > 40) {
        const targetX = 100 + Math.random() * (canvas.width - 200);
        const targetY = 80 + Math.random() * (canvas.height / 2);
        launchFirework(targetX, targetY);
        autoTimer = 0;
      }

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.update();
        r.draw(ctx);

        if (r.hasArrived()) {
          const pCount = 45 + Math.floor(Math.random() * 15);
          for (let pIndex = 0; pIndex < pCount; pIndex++) {
            particles.push(new Particle(r.x, r.y, r.color));
          }
          rockets.splice(i, 1);
        }
      }

      // Update particles
      for (let j = particles.length - 1; j >= 0; j--) {
        const p = particles[j];
        p.update();
        p.draw(ctx);
        if (p.alpha <= 0) {
          particles.splice(j, 1);
        }
      }

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    const handleCanvasClick = (e: MouseEvent) => {
      launchFirework(e.clientX, e.clientY);
    };

    canvas.addEventListener('click', handleCanvasClick);

    return () => {
      canvas.removeEventListener('click', handleCanvasClick);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-between items-center text-white overflow-hidden bg-[#0d0d0f] select-none">
      
      {/* Background Interactive Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        id="fireworks-canvas"
        className="absolute inset-0 z-0 cursor-crosshair block pointer-events-auto"
      />

      {/* Decorative vertical falling floating emojis */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden select-none opacity-15">
        {decorSparks.map((sp) => (
          <motion.div
            key={sp.id}
            className="absolute text-5xl"
            style={{ left: sp.left, top: '-50px' }}
            animate={{
              y: [0, window.innerHeight + 100],
              x: [0, Math.sin(sp.id) * 30, 0],
              rotate: [0, 360 * (sp.id % 2 === 0 ? 1 : -1)]
            }}
            transition={{
              duration: 10 + Math.random() * 6,
              repeat: Infinity,
              ease: 'linear',
              delay: sp.delay
            }}
          >
            {sp.emoji}
          </motion.div>
        ))}
      </div>

      {/* Top clean tip */}
      <div className="relative z-20 w-full max-w-4xl px-8 pt-6 flex justify-between items-center bg-transparent pointer-events-auto">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-[9px] uppercase font-bold tracking-widest text-amber-400">
            انقر على الشاشة لإشعال الألعاب النارية • TAPPING KEEPS SPARKS IGNITING
          </span>
        </div>
      </div>

      {/* Center card box */}
      <div className="relative z-20 max-w-lg w-full px-6 flex-1 flex flex-col justify-center items-center pointer-events-auto my-8">
        <motion.div
          id="final-message-box"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative text-center p-8 md:p-11 rounded-[32px] bg-white/[0.015] border border-white/5 backdrop-blur-xl shadow-2xl space-y-5 w-full"
        >
          {/* Subtle amber backing glow */}
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-tr from-amber-500/[0.015] to-amber-500/[0.03] -z-10 filter blur-lg" />

          {/* Birthday Cake emoji container */}
          <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-amber-600 p-3 shadow-lg border border-amber-400/20">
            <span className="text-3xl">🎂</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3.5xl md:text-4.5xl font-black tracking-tight text-white leading-tight">
              Happy Birthday, <span className="text-amber-400 font-bold">Ali</span>!
            </h1>
            <p className="font-sans text-amber-300/90 text-sm tracking-wide font-light">
              سنة حلوة وسعيدة يا علي
            </p>
          </div>

          <p className="text-gray-300 text-sm font-sans leading-relaxed max-w-sm mx-auto font-light">
            "نأمل أن يحمل لك هذا العام الجديد نجاحات متتالية، وأفراحاً جميلة، وأمنيات تتحقق بكل خير وسعادة."
          </p>

          {/* Simple decoration tags */}
          <div className="flex justify-center gap-5 items-center pt-3 border-t border-white/5">
            <div className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-wider text-amber-400">
              <Sparkles className="w-3 h-3" />
              <span>تألق</span>
            </div>
            <div className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-wider text-[#fbbf24]">
              <Heart className="w-3 h-3" />
              <span>فرح</span>
            </div>
            <div className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-wider text-[#fbbf24]">
              <Award className="w-3 h-3" />
              <span>نجاح</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Outer borders */}
      <div className="absolute inset-0 border-[16px] border-[#0d0d0f] pointer-events-none z-50"></div>
      <div className="absolute inset-0 border border-white/5 pointer-events-none z-50"></div>

      {/* Replay action row */}
      <div className="relative z-20 w-full max-w-4xl px-6 pb-12 flex justify-center items-center pointer-events-auto">
        <motion.button
          id="replay-surprise-btn"
          onClick={onReplay}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-black hover:bg-amber-400 transition-colors duration-300 font-bold uppercase tracking-wider text-xs cursor-pointer shadow-lg"
        >
          <RotateCcw className="w-3.5 h-3.5 text-black group-hover:rotate-180 transition-transform duration-500" />
          <span>إعادة تشغيل المفاجآت • Replay</span>
        </motion.button>
      </div>

    </div>
  );
}
