'use client';

import React, {useMemo, useState} from 'react';
import Image from 'next/image';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Cookie,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import BrownieImage from './BrownieImage';

const BROTHERS_LOGO_SRC =
  '/assets/aistudio/Cheerful_Brownie_Brothers_Logo_46afefb3.png';

const DEFAULT_WHATSAPP_NUMBER = '553187627173';

const rawWhatsappEnv =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER;
const digitsOnlyWhatsapp = rawWhatsappEnv.replace(/\D/g, '');
const isWhatsappConfigured = digitsOnlyWhatsapp.length >= 10;

const WHATSAPP_VALUE = isWhatsappConfigured
  ? digitsOnlyWhatsapp
  : DEFAULT_WHATSAPP_NUMBER;

function formatarWhatsApp(numero: string): string {
  const digits = numero.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('55')) {
    return `+55 ${digits.slice(2, 4)} ${digits.slice(4, 8)}-${digits.slice(8)}`;
  }
  if (digits.length === 13 && digits.startsWith('55')) {
    return `+55 ${digits.slice(2, 4)} ${digits.slice(4, 9)}-${digits.slice(9)}`;
  }
  return `+${digits}`;
}

const WHATSAPP_DISPLAY = formatarWhatsApp(WHATSAPP_VALUE);

interface ProdutoItem {
  nomeIngles: string;
  nomePortugues: string;
  nomeCompleto: string;
  detalhe: string;
  imagem: string;
  cor: 'pastel' | 'creme' | 'vibrante' | 'ouro';
}

const produtos: ProdutoItem[] = [
  {
    nomeIngles: "Brothers' Classic",
    nomePortugues: 'Clássico dos Irmãos',
    nomeCompleto: "Brothers' Classic — Clássico dos Irmãos",
    detalhe:
      'Brownie tradicional de chocolate, casquinha crocante e interior molhadinho. É o primeiro lançamento!',
    imagem: '/images/classico.jpg',
    cor: 'pastel',
  },
  {
    nomeIngles: 'White Cloud',
    nomePortugues: 'Nuvem Branca',
    nomeCompleto: 'White Cloud — Nuvem Branca',
    detalhe: 'Brownie de chocolate branco.',
    imagem: '/images/nuvem-branca.jpg',
    cor: 'creme',
  },
  {
    nomeIngles: 'Color Explosion',
    nomePortugues: 'Explosão Colorida',
    nomeCompleto: 'Color Explosion — Explosão Colorida',
    detalhe: "Brownie de chocolate com M&M's.",
    imagem: '/images/explosao-colorida.jpg',
    cor: 'vibrante',
  },
  {
    nomeIngles: 'Double Crunch',
    nomePortugues: 'Dupla Crocância',
    nomeCompleto: 'Double Crunch — Dupla Crocância',
    detalhe: 'Brownie de chocolate com Oreo.',
    imagem: '/images/dupla-crocancia.jpg',
    cor: 'ouro',
  },
];

export default function IrmaosDoBrownieClient() {
  const [nome, setNome] = useState<string>('');
  const [sabor, setSabor] = useState<string>(produtos[0].nomeCompleto);
  const [quantidade, setQuantidade] = useState<number>(1);
  const [observacao, setObservacao] = useState<string>('');
  const [pedidoGerado, setPedidoGerado] = useState<boolean>(false);

  const mensagemPedido = useMemo(() => {
    const cliente = nome.trim() || 'Cliente';
    return [
      '*PEDIDO - IRMÃOS DO BROWNIE*',
      '',
      `Nome: ${cliente}`,
      `Sabor: ${sabor}`,
      `Quantidade: ${quantidade}`,
      `Observação: ${observacao.trim() || 'Nenhuma'}`,
      '',
      'Olá! Gostaria de fazer este pedido!',
    ].join('\n');
  }, [nome, sabor, quantidade, observacao]);

  const whatsappOrderUrl = useMemo(() => {
    return `https://wa.me/${WHATSAPP_VALUE}?text=${encodeURIComponent(mensagemPedido)}`;
  }, [mensagemPedido]);

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_VALUE}`;

  function escolherSabor(nomeSabor: string) {
    setSabor(nomeSabor);
    setPedidoGerado(false);
    document.getElementById('encomendas')?.scrollIntoView({
      behavior: 'smooth',
    });
  }

  function pedir(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPedidoGerado(true);

    if (isWhatsappConfigured) {
      const link = document.createElement('a');
      link.href = whatsappOrderUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  return (
    <div className="site min-h-screen flex flex-col">
      {/* CABEÇALHO */}
      <header className="header">
        <a href="#inicio" className="brand">
          <span className="brand-logo">
            <Image
              src={BROTHERS_LOGO_SRC}
              alt="Logo Irmãos do Brownie"
              fill
              sizes="56px"
              priority
              referrerPolicy="no-referrer"
              className="object-contain p-0.5"
            />
          </span>
          <span className="brand-text">
            <strong>Irmãos</strong>
            <small>do Brownie</small>
          </span>
        </a>

        <nav aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#historia">História</a>
          <a href="#encomendas" className="nav-order">
            <span>Encomendas</span>
            <Heart className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* CAPA */}
        <section className="hero" id="inicio">
          <div className="hero-decoration decoration-one" aria-hidden="true">
            <Sparkles className="h-7 w-7" />
          </div>
          <div className="hero-decoration decoration-two" aria-hidden="true">
            <Star className="h-7 w-7" />
          </div>

          <motion.div
            className="hero-text"
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45}}
          >
            <span className="welcome">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              FEITO COM MUITO CARINHO
            </span>

            <h1>
              Uma dupla
              <br />
              de irmãos,
              <br />
              <span>muitos sabores!</span>
            </h1>

            <p className="hero-slogan">
              &ldquo;Dois irmãos, um sabor inesquecível!&rdquo;
            </p>

            <p className="hero-desc">
              Conheça o nosso primeiro lançamento, o{' '}
              <strong>Brothers&apos; Classic — Clássico dos Irmãos</strong>:
              brownie tradicional de chocolate, casquinha crocante e interior
              molhadinho.
            </p>

            <div>
              <a href="#cardapio" className="primary-button">
                <span>Descobrir os sabores</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="hero-note">
              <Heart className="h-4 w-4 text-[#b85d19]" aria-hidden="true" />
              <span>Uma aventura cheia de chocolate!</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{opacity: 0, scale: 0.96}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, delay: 0.1}}
          >
            <div className="sun-shape" aria-hidden="true" />

            <div className="main-photo">
              <BrownieImage
                src="/images/brownie-principal.jpg"
                alt="Fotografia real dos brownies artesanais dos Irmãos do Brownie"
                sizes="(max-width: 720px) 100vw, 45vw"
                fallbackLabel="Fotografia do brownie principal (/images/brownie-principal.jpg)"
                priority
              />
            </div>

            <div className="floating-label">
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>Feito com carinho!</span>
            </div>
          </motion.div>
        </section>

        {/* FAIXA AMARELA */}
        <div className="yellow-strip">
          <span>
            <Cookie className="h-4 w-4" aria-hidden="true" /> MUITO CHOCOLATE
          </span>
          <span>
            <Star className="h-4 w-4" aria-hidden="true" /> MUITA ALEGRIA
          </span>
          <span>
            <Heart className="h-4 w-4" aria-hidden="true" /> MUITO CARINHO
          </span>
          <span>
            <Sparkles className="h-4 w-4" aria-hidden="true" /> MUITO SABOR
          </span>
        </div>

        {/* CARDÁPIO */}
        <section className="menu-section" id="cardapio">
          <div className="section-title">
            <span className="eyebrow">NOSSO CANTINHO DOCE</span>
            <h2>
              Qual vai ser o seu <span>favorito?</span>
            </h2>
            <p>Conheça os quatro sabores preparados pelos dois irmãos!</p>
          </div>

          <div className="products">
            {produtos.map((produto, index) => (
              <motion.article
                className={`product-card ${produto.cor}`}
                key={produto.nomeCompleto}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.35, delay: index * 0.06}}
              >
                <div className="product-number">0{index + 1}</div>

                <div className="product-image">
                  <BrownieImage
                    src={produto.imagem}
                    alt={`Fotografia real do brownie ${produto.nomeCompleto}`}
                    sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 25vw"
                    fallbackLabel={produto.imagem}
                  />
                </div>

                <div className="product-content">
                  <span className="product-subtitle">
                    {produto.nomeIngles}
                  </span>
                  <h3>{produto.nomePortugues}</h3>
                  <p>{produto.detalhe}</p>

                  <button
                    type="button"
                    onClick={() => escolherSabor(produto.nomeCompleto)}
                  >
                    <span>Escolher este</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* HISTÓRIA */}
        <section className="story-section" id="historia">
          <motion.div
            className="story-art"
            initial={{opacity: 0, x: -16}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45}}
          >
            <div className="story-circle">
              <Image
                src={BROTHERS_LOGO_SRC}
                alt="David e Daniel — Irmãos do Brownie"
                fill
                sizes="(max-width: 720px) 280px, 360px"
                referrerPolicy="no-referrer"
                className="object-contain p-5"
              />
            </div>

            <span className="story-star" aria-hidden="true">
              <Star className="h-5 w-5" />
            </span>
            <span className="story-heart" aria-hidden="true">
              <Heart className="h-5 w-5" />
            </span>
          </motion.div>

          <motion.div
            className="story-text"
            initial={{opacity: 0, x: 16}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.45}}
          >
            <span className="eyebrow">A HISTÓRIA</span>
            <h2>
              Dois irmãos e uma ideia muito <span>gostosa!</span>
            </h2>

            <p>
              Tudo começou com uma ideia divertida de David e Daniel: criar
              brownies deliciosos e compartilhar essa alegria com outras
              pessoas.
            </p>

            <p>
              Assim nasceu o Irmãos do Brownie: dois irmãos empreendedores com
              muita criatividade, vontade de aprender e uma paixão especial por
              chocolate!
            </p>

            <strong className="story-quote">
              Pequenos empreendedores, grandes sonhos! Dois irmãos, um sabor
              inesquecível!
            </strong>

            <div className="guardian-note flex items-start gap-2.5 mt-5">
              <ShieldCheck
                className="h-5 w-5 text-[#9f4f15] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Como os fundadores são menores de idade, todo contato comercial,
                encomendas, pagamentos e entregas acontecem sob supervisão e
                responsabilidade do pai/responsável adulto.
              </span>
            </div>
          </motion.div>
        </section>

        {/* PEDIDOS */}
        <section className="order-section" id="encomendas">
          <div className="section-title">
            <span className="eyebrow">ENCOMENDAS</span>
            <h2>
              Seu brownie está <span>esperando!</span>
            </h2>
            <p>Escolha seu sabor e mande seu pedido pelo WhatsApp.</p>
          </div>

          <form className="order-form" onSubmit={pedir}>
            <label htmlFor="cliente-nome">Como podemos chamar você?</label>
            <input
              id="cliente-nome"
              name="nome"
              type="text"
              value={nome}
              onChange={(e) => {
                setNome(e.target.value);
                setPedidoGerado(false);
              }}
              placeholder="Seu nome"
              required
            />

            <label htmlFor="brownie-sabor">Qual brownie você deseja?</label>
            <select
              id="brownie-sabor"
              name="sabor"
              value={sabor}
              onChange={(e) => {
                setSabor(e.target.value);
                setPedidoGerado(false);
              }}
            >
              {produtos.map((p) => (
                <option key={p.nomeCompleto} value={p.nomeCompleto}>
                  {p.nomeCompleto}
                </option>
              ))}
            </select>

            <label htmlFor="brownie-quantidade">Quantos brownies?</label>
            <input
              id="brownie-quantidade"
              name="quantidade"
              type="number"
              min={1}
              max={50}
              value={quantidade}
              onChange={(e) => {
                const valor = Number(e.target.value);
                setQuantidade(
                  Math.max(1, Math.min(50, Number.isNaN(valor) ? 1 : valor)),
                );
                setPedidoGerado(false);
              }}
              required
            />

            <label htmlFor="cliente-observacao">Alguma observação?</label>
            <textarea
              id="cliente-observacao"
              name="observacao"
              value={observacao}
              onChange={(e) => {
                setObservacao(e.target.value);
                setPedidoGerado(false);
              }}
              placeholder="Escreva aqui (opcional)"
            />

            <div className="guardian-note flex items-start gap-2">
              <ShieldCheck
                className="h-4 w-4 text-[#9f4f15] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Atendimento comercial, pagamentos e entregas sob supervisão e
                responsabilidade de um responsável adulto.
              </span>
            </div>

            <button type="submit" className="submit-button">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Enviar pedido pelo WhatsApp · {WHATSAPP_DISPLAY}</span>
            </button>

            <small className="text-center text-[#705548]">
              Seu pedido será enviado diretamente para o nosso WhatsApp
              comercial.
            </small>

            {pedidoGerado && (
              <div className="guardian-note" role="status">
                <p className="font-extrabold mb-1">
                  Mensagem preparada para o WhatsApp!
                </p>
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold text-[#9f5420]"
                >
                  Abrir pedido no WhatsApp ({WHATSAPP_DISPLAY})
                </a>
              </div>
            )}
          </form>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="footer-logo">
          <Image
            src={BROTHERS_LOGO_SRC}
            alt="Logo Irmãos do Brownie"
            fill
            sizes="76px"
            referrerPolicy="no-referrer"
            className="object-contain p-1"
          />
        </div>
        <div className="footer-brand">Irmãos do Brownie</div>
        <p>Dois irmãos, um sabor inesquecível!</p>
        <p className="text-sm text-[#ffe680]">
          Encomendas, pagamentos e entregas sob supervisão de responsável adulto.
        </p>
        <div className="footer-line" aria-hidden="true" />
        <small>© 2026 Irmãos do Brownie · Da nossa cozinha para você</small>
      </footer>

      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
        aria-label={`Falar no WhatsApp ${WHATSAPP_DISPLAY}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
      </a>
    </div>
  );
}
