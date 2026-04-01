"use client";

import React, { useEffect, useRef, useState } from 'react';
import { 
  Cpu, 
  Code2, 
  Database, 
  BrainCircuit, 
  ChevronRight, 
  LineChart,
  Lightbulb,
  CircleCheck, 
  Menu,
  X,
  Zap,
  Layers,
  ArrowRight,
  Server,
  Activity,
  BarChart3,
  Rocket,
  ShieldCheck
} from 'lucide-react';

import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

// --- STYLES & FONT INJECTION ---
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;900&display=swap');

  :root {
    --bg-color: #ffffff;
    --text-main: #0a0a0a;
  }

  body {
    background-color: var(--bg-color);
    color: var(--text-main);
    font-family: 'Outfit', sans-serif;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  .glass-nav {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(24px) saturate(150%);
    -webkit-backdrop-filter: blur(24px) saturate(150%);
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  }

  .animate-text-gradient {
    background-size: 200% auto;
    animation: textGradient 8s linear infinite;
  }
  
  @keyframes textGradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(40px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  
  .hero-animate {
    animation: fadeInUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }

  .reveal {
    opacity: 0;
    transform: translateY(40px) scale(0.98);
    transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .reveal.active {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  .delay-100 { animation-delay: 100ms; transition-delay: 100ms; }
  .delay-200 { animation-delay: 200ms; transition-delay: 200ms; }
  .delay-300 { animation-delay: 300ms; transition-delay: 300ms; }

  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

  /* Animação do Carrossel Infinito */
  @keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-scroll {
    animation: scroll 40s linear infinite;
    width: max-content;
  }
  .animate-scroll:hover {
    animation-play-state: paused;
  }
`;

// --- CUSTOM HOOKS ---
const useScrollReveal = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(reveal => observer.observe(reveal));
    return () => reveals.forEach(reveal => observer.unobserve(reveal));
  }, []);
};

// --- COMPONENTS ---

const AdvancedParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; 
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let mouse = { x: -1000, y: -1000, radius: 250 }; 

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    class Node {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
      size: number;

      constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth; 
        this.y = Math.random() * canvasHeight;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
      }

      update(canvasWidth: number, canvasHeight: number) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x += (dx / distance) * force * 1.5; 
          this.y += (dy / distance) * force * 1.5;
        } else {
          this.x += (this.baseX - this.x) * 0.05 + this.vx;
          this.y += (this.baseY - this.y) * 0.05 + this.vy;
          this.baseX += this.vx;
          this.baseY += this.vy;
        }

        if (this.baseX < 0 || this.baseX > canvasWidth) this.vx = -this.vx;
        if (this.baseY < 0 || this.baseY > canvasHeight) this.vy = -this.vy;
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = 'rgba(0, 0, 0, 0.15)'; 
        context.fill();
      }
    }

    let nodes: Node[] = [];
    const nodeCount = window.innerWidth < 768 ? 40 : 70;
    const connectionDistance = 150;

    const init = () => {
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node(canvas.width, canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].update(canvas.width, canvas.height);
        nodes[i].draw(ctx);

        for (let j = i; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            const opacity = 1 - (distance / connectionDistance);
            ctx.strokeStyle = `rgba(0, 0, 0, ${opacity * 0.08})`; 
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 mix-blend-multiply opacity-60"
    />
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center relative overflow-hidden transition-transform group-hover:scale-105">
              <Activity className="w-5 h-5 text-white relative z-10" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-zinc-900 ml-2">Orivatech.</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Serviços', 'Stack', 'Metodologia'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm font-bold uppercase tracking-widest">
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <button className="bg-zinc-900 px-8 py-3 rounded-full text-white text-sm font-bold uppercase tracking-wider hover:bg-zinc-800 hover:shadow-xl hover:shadow-zinc-900/20 hover:-translate-y-0.5 transition-all duration-300">
              Iniciar Projeto
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-900">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-2xl border-b border-zinc-200 absolute w-full shadow-2xl">
          <div className="px-6 pt-4 pb-8 space-y-4 text-center">
            {['Serviços', 'Stack', 'Metodologia'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-zinc-600 font-bold block text-xl py-2 uppercase tracking-widest">
                {item}
              </a>
            ))}
            <button className="w-full mt-6 bg-zinc-900 text-white px-4 py-4 rounded-full font-bold uppercase tracking-wider">
              Iniciar Projeto
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden flex items-center justify-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-zinc-100 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center mt-12">
        <div className="hero-animate inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-zinc-200 shadow-sm mb-8">
          <span className="flex h-2 w-2 rounded-full bg-zinc-900 animate-pulse"></span>
          <span className="text-xs font-bold text-zinc-900 tracking-widest uppercase">Data Science & AI Engineering</span>
        </div>
        
        <h1 className="hero-animate delay-100 text-[13vw] sm:text-[8rem] lg:text-[11rem] font-black tracking-tighter uppercase leading-[0.85] text-transparent bg-clip-text bg-gradient-to-br from-zinc-900 via-zinc-500 to-zinc-900 animate-text-gradient drop-shadow-xl select-none mb-6">
          ORIVATECH
        </h1>
        
        <p className="hero-animate delay-200 mt-4 text-xl md:text-3xl text-zinc-500 max-w-4xl mx-auto mb-16 leading-tight font-light">
          Nós não criamos apenas sites. Nós projetamos <strong className="text-zinc-900 font-medium">ecossistemas digitais</strong> alimentados por Inteligência Artificial para marcas de elite.
        </p>
        
        <div className="hero-animate delay-300 flex flex-col sm:flex-row gap-6 justify-center items-center w-full sm:w-auto">
          <button className="bg-zinc-900 w-full sm:w-auto px-10 py-5 rounded-full font-bold text-white uppercase tracking-widest hover:bg-zinc-800 hover:shadow-2xl hover:shadow-zinc-900/20 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
            Explorar Tecnologia <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

// --- NOVA SEÇÃO: CARROSSEL DE STACK INFINITO ---
const TechStackMarquee = () => {
  const techs = [
    "Next.js", "React", "TypeScript", "Python", "FastAPI", 
    "PyTorch", "LangChain", "OpenAI", "AWS", "Docker", 
    "Kubernetes", "PostgreSQL", "Redis", "Vercel", "TailwindCSS", "Node.js"
  ];
  
  // Duplicamos o array para criar o efeito de loop infinito perfeito
  const doubledTechs = [...techs, ...techs];

  return (
    <section id="stack" className="relative py-12 bg-white border-y border-zinc-100 overflow-hidden z-10">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center reveal">
        <p className="text-xs font-bold text-zinc-400 tracking-widest uppercase">Tecnologias que Dominamos Absolutamente</p>
      </div>

      <div className="flex animate-scroll items-center gap-8">
        {doubledTechs.map((tech, idx) => (
          <div key={idx} className="flex items-center gap-3 px-6 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl hover:border-zinc-300 hover:shadow-md transition-all duration-300 cursor-default">
            <span className="font-bold text-zinc-700 text-lg whitespace-nowrap">{tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

interface InteractiveCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  delay: string;
}

const InteractiveCard = ({ title, description, icon: Icon, delay }: InteractiveCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`reveal ${delay} relative h-full rounded-3xl bg-zinc-100 p-[1px] overflow-hidden group hover:shadow-2xl hover:shadow-zinc-200/50 transition-shadow duration-500`}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
           style={{ background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(0,0,0,0.1), transparent 40%)' }} 
      />
      
      <div className="relative h-full w-full rounded-[23px] bg-white p-10 flex flex-col z-10">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[23px] pointer-events-none"
             style={{ background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(0,0,0,0.02), transparent 40%)' }} 
        />

        <div className="w-16 h-16 rounded-2xl bg-zinc-50 flex items-center justify-center mb-8 border border-zinc-100 group-hover:border-zinc-300 group-hover:bg-zinc-100 transition-colors duration-500">
          <Icon className="w-8 h-8 text-zinc-400 group-hover:text-zinc-900 transition-colors duration-300" />
        </div>
        <h3 className="text-2xl font-bold mb-4 text-zinc-900 tracking-wide">
          {title}
        </h3>
        <p className="text-zinc-500 leading-relaxed flex-grow text-lg font-light">
          {description}
        </p>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Web Neural",
      icon: Code2,
      description: "Aplicações escaláveis com reatividade absoluta. Performance brutal construída para o usuário do amanhã.",
      delay: ""
    },
    {
      title: "Data Science",
      icon: Database,
      description: "Extração de ouro digital. Dashboards vivos e análise preditiva para empresas guiadas por números reais.",
      delay: "delay-100"
    },
    {
      title: "Engines de IA",
      icon: BrainCircuit,
      description: "Agentes autônomos e fine-tuning de LLMs. Coloque uma inteligência de elite para trabalhar pela sua marca.",
      delay: "delay-200"
    }
  ];

  return (
    <section id="servicos" className="relative py-32 lg:py-40 z-10 bg-[#fbfbfd]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20 reveal flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <span className="text-zinc-500 font-bold tracking-widest uppercase text-sm mb-4 block">Capacidades Core</span>
            <h2 className="text-5xl md:text-7xl font-black text-zinc-900 tracking-tighter">Domínio <br/>Tecnológico.</h2>
          </div>
          <p className="text-zinc-500 text-xl max-w-lg font-light leading-relaxed">Não somos generalistas. Somos especialistas profundos nas camadas mais valiosas do desenvolvimento moderno.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc, idx) => (
            <InteractiveCard key={idx} {...svc} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- NOVA SEÇÃO DE PERSUASÃO E IMPACTO ---
const ImpactSection = () => {
  return (
    <section className="relative py-24 bg-white z-10 border-y border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="reveal">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mb-6 mx-auto md:mx-0">
              <Rocket className="w-6 h-6 text-zinc-900" />
            </div>
            <h3 className="text-4xl font-black text-zinc-900 mb-2">3x Mais Rápido</h3>
            <p className="text-zinc-500 text-lg font-light">Nossa esteira ágil e uso de IAs internas nos permite entregar MVPs robustos em tempo recorde.</p>
          </div>
          <div className="reveal delay-100">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mb-6 mx-auto md:mx-0">
              <ShieldCheck className="w-6 h-6 text-zinc-900" />
            </div>
            <h3 className="text-4xl font-black text-zinc-900 mb-2">100% Proprietário</h3>
            <p className="text-zinc-500 text-lg font-light">Você não aluga tecnologia. Nós desenvolvemos o código fonte e a propriedade intelectual é 100% sua.</p>
          </div>
          <div className="reveal delay-200">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mb-6 mx-auto md:mx-0">
              <BarChart3 className="w-6 h-6 text-zinc-900" />
            </div>
            <h3 className="text-4xl font-black text-zinc-900 mb-2">Foco no ROI</h3>
            <p className="text-zinc-500 text-lg font-light">Arquitetura focada em conversão, retenção e escalabilidade. Cada linha de código visa lucro para sua empresa.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

interface WorkflowStepProps {
  step: string;
  title: string;
  desc: string;
  icon: React.ElementType;
  isLast?: boolean;
}

const WorkflowStep = ({ step, title, desc, icon: Icon, isLast }: WorkflowStepProps) => {
  return (
    <div className="reveal flex gap-8 relative group">
      {!isLast && (
        <div className="absolute left-8 top-16 bottom-[-32px] w-[2px] bg-gradient-to-b from-zinc-200 to-transparent group-hover:from-zinc-400 transition-colors duration-500"></div>
      )}
      
      <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-white border border-zinc-200 flex items-center justify-center group-hover:border-zinc-900 group-hover:shadow-[0_0_20px_rgba(0,0,0,0.1)] transition-all duration-500">
        <Icon className="w-6 h-6 text-zinc-400 group-hover:text-zinc-900 transition-colors duration-500" />
      </div>
      
      <div className="pb-16 pt-3">
        <span className="text-zinc-400 text-sm font-bold tracking-widest uppercase mb-2 block group-hover:text-zinc-900 transition-colors">Fase {step}</span>
        <h3 className="text-3xl font-bold text-zinc-900 mb-3 tracking-tight">{title}</h3>
        <p className="text-zinc-500 leading-relaxed max-w-md font-light text-lg">{desc}</p>
      </div>
    </div>
  );
};

const Workflow = () => {
  const steps = [
    { step: "01", title: "Arquitetura", desc: "Mapeamento topológico do desafio. Desenhamos a estrutura de dados e o fluxo antes de tocar no código.", icon: Layers },
    { step: "02", title: "Pipeline", desc: "Estruturação dos dutos de dados e integração das APIs essenciais para a inteligência rodar lisa.", icon: Database },
    { step: "03", title: "Síntese", desc: "A magia acontece. O front-end encontra o back-end alimentado por IA em uma interface impecável.", icon: Code2 },
    { step: "04", title: "Lançamento", desc: "Deploy em infraestrutura Cloud-Native. Escalabilidade enterprise desde o dia zero.", icon: Zap }
  ];

  return (
    <section id="metodologia" className="relative py-32 bg-white z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2 reveal">
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-zinc-900 tracking-tighter leading-none">Processo <br/>Implacável.</h2>
          <p className="text-zinc-500 text-xl mb-12 leading-relaxed font-light">
            Deixamos o achismo de lado. Nossa esteira de produção é matemática, ágil e orientada a dados concretos.
          </p>
          <div className="space-y-6 bg-zinc-50 border border-zinc-100 p-8 rounded-3xl">
            {[
              { text: "Clean Architecture" },
              { text: "Zero-Downtime Deploy" },
              { text: "Segurança Absoluta" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-zinc-200 flex items-center justify-center">
                  <CircleCheck className="text-zinc-900 w-4 h-4" />
                </div>
                <span className="font-bold text-zinc-900 text-lg tracking-wide">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:w-1/2 w-full">
          <div className="pl-4 md:pl-12">
            {steps.map((s, i) => (
              <WorkflowStep key={i} {...s} isLast={i === steps.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CTA FINAL PERSUASIVO COM ESCASSEZ ---
const MotivationalCTA = () => {
  return (
    <section className="relative py-40 z-10 overflow-hidden bg-zinc-900 rounded-t-[3rem]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center reveal">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-xs font-bold text-white tracking-widest uppercase">Disponibilidade Limitada este mês</span>
        </div>

        <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none uppercase">
          Pronto para <br/>a Evolução?
        </h2>
        <p className="text-2xl text-zinc-400 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
          Sua concorrência já está usando IA. Não fique para trás. Agende uma <strong className="text-white">consultoria estratégica gratuita</strong> com nossos especialistas e descubra o plano exato para escalar seu negócio.
        </p>
        
        <button className="bg-white text-zinc-900 px-12 py-6 rounded-full text-xl font-black uppercase tracking-[0.1em] hover:scale-105 hover:bg-zinc-100 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center justify-center gap-3 mx-auto">
          Agendar Consultoria Gratuita <ArrowRight className="w-6 h-6" />
        </button>
        <p className="mt-6 text-zinc-500 text-sm font-light">Sem compromisso. Resposta em até 24 horas.</p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative bg-[#050505] z-10 pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Activity className="w-8 h-8 text-white" />
              <span className="font-black text-4xl tracking-tighter text-white uppercase">Orivatech.</span>
            </div>
            <p className="text-zinc-500 max-w-md mb-8 font-light text-lg leading-relaxed">
              Engenharia front-end extrema. Inteligência artificial profunda. O novo padrão da web.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"><FaTwitter className="w-5 h-5" /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"><FaGithub className="w-5 h-5" /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all"><FaLinkedin className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">Stack</h4>
            <ul className="space-y-4 text-zinc-500 font-light text-lg">
              <li><a href="#" className="hover:text-white transition-colors">React & Next.js</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Python & FastAPI</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LLMs & LangChain</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Engineering</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest">Contato</h4>
            <ul className="space-y-4 text-zinc-500 font-light text-lg">
              <li><a href="#" className="hover:text-white transition-colors">Fale Conosco</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Github</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-zinc-600 font-medium">
          <p>© {new Date().getFullYear()} ORIVATECH. THE FUTURE IS HERE.</p>
          <div className="flex gap-6 mt-4 md:mt-0 uppercase text-sm tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  useScrollReveal();

  return (
    <>
      <style>{globalStyles}</style>
      <div className="relative min-h-screen font-sans selection:bg-zinc-900 selection:text-white">
        <AdvancedParticleBackground />
        <Navbar />
        <main>
          <Hero />
          <TechStackMarquee />
          <ImpactSection />
          <Services />
          <Workflow />
          <MotivationalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}