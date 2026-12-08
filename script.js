/**
 * AVRE Intelligence — Interactive Executive Experience
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky Header Elevation on Scroll
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 16) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

  const closeMobileMenu = () => {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  };

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileDrawer.classList.toggle('open', !isExpanded);
      mobileDrawer.setAttribute('aria-hidden', String(isExpanded));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // 4. Interactive Executive Scenario Switcher (Hero Console)
  const scenarios = {
    clinica: {
      client:
        'Boa noite. Gostaria de saber se há disponibilidade para uma avaliação dermatológica ainda nesta semana e como funcionam as condições de atendimento.',
      avre:
        'Boa noite! Temos horários disponíveis em nossa unidade principal nesta quinta-feira às 15h30 ou sexta-feira às 10h00. A consulta inclui mapeamento completo e trabalhamos com modalidade particular e reembolso assistido. Qual destes horários se adapta melhor à sua rotina?',
      session: 'Container Dedicado • Saúde & Clínicas',
      context: '99,8% de Precisão Semântica',
    },
    imobiliaria: {
      client:
        'Olá, vi o empreendimento de 4 suítes de alto padrão. Vocês aceitam permuta parcial e têm disponibilidade para visita privada amanhã?',
      avre:
        'Olá! Sim, o proprietário analisa permuta de até 40% em imóveis selecionados. Podemos agendar sua visita privada amanhã às 11h00 ou às 16h00 com nosso consultor sênior. Prefere o período da manhã ou da tarde?',
      session: 'Container Dedicado • Imobiliário Prime',
      context: 'Qualificação Patrimonial Ativa',
    },
    juridico: {
      client:
        'Bom dia. Preciso de uma reunião urgente sobre reestruturação societária para nossa empresa.',
      avre:
        'Bom dia. Compreendo a prioridade da demanda societária. Nossa banca empresarial possui agenda disponível hoje às 17h00 por videoconferência ou presencialmente amanhã às 09h30. Posso reservar um destes horários para os sócios?',
      session: 'Container Dedicado • Sigilo Executivo',
      context: 'Triagem Corporativa Sem Ruído',
    },
  };

  const scenarioTabs = document.querySelectorAll('.scenario-tab');
  const msgClientText = document.getElementById('msgClientText');
  const msgAvreText = document.getElementById('msgAvreText');
  const telemetrySession = document.getElementById('telemetrySession');
  const telemetryContext = document.getElementById('telemetryContext');
  const dialogueStream = document.getElementById('dialogueStream');
  let scenarioTimer = null;

  scenarioTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-scenario');
      const data = scenarios[key];
      if (!data || tab.classList.contains('active')) return;

      scenarioTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (dialogueStream) {
        if (scenarioTimer) clearTimeout(scenarioTimer);
        dialogueStream.classList.add('is-switching');

        scenarioTimer = setTimeout(() => {
          if (msgClientText) msgClientText.textContent = data.client;
          if (msgAvreText) msgAvreText.textContent = data.avre;
          if (telemetrySession) telemetrySession.textContent = data.session;
          if (telemetryContext) telemetryContext.textContent = data.context;
          dialogueStream.classList.remove('is-switching');
        }, 160);
      }
    });
  });

  // 5. FAQ Accordion (with initial active support & responsive resize recalculation)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    if (item.classList.contains('active')) {
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close other items
      faqItems.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-question');
        const otherAns = other.querySelector('.faq-answer');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  window.addEventListener(
    'resize',
    () => {
      const activeAnswer = document.querySelector('.faq-item.active .faq-answer');
      if (activeAnswer) {
        activeAnswer.style.maxHeight = `${activeAnswer.scrollHeight}px`;
      }
    },
    { passive: true }
  );

  // 6. Pre-select Plan when clicking Starter or Growth buttons
  const planSelectButtons = document.querySelectorAll('[data-plan-select]');
  const interestSelect = document.getElementById('interestPlan');
  const companyInput = document.getElementById('companyName');

  planSelectButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetPlan = button.getAttribute('data-plan-select');
      if (interestSelect && targetPlan) {
        interestSelect.value = targetPlan;
      }
      if (companyInput) {
        setTimeout(() => companyInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  // 7. Executive Contact Form Handling & Phone Mask (WhatsApp Direct Close)
  const contactForm = document.getElementById('executiveContactForm');
  const formFeedback = document.getElementById('formFeedback');
  const phoneInputs = document.querySelectorAll('#contactPhone, #studioPhone');

  phoneInputs.forEach((input) => {
    input.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (digits.length > 6) {
        const area = digits.slice(0, 2);
        const prefix = digits.length === 11 ? digits.slice(2, 7) : digits.slice(2, 6);
        const suffix = digits.length === 11 ? digits.slice(7, 11) : digits.slice(6, 10);
        e.target.value = `(${area}) ${prefix}-${suffix}`;
      } else if (digits.length > 2) {
        e.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      } else if (digits.length > 0) {
        e.target.value = `(${digits}`;
      }
    });
  });

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const companyName = document.getElementById('companyName')?.value.trim();
      const contactName = document.getElementById('contactName')?.value.trim();
      const contactPhone = document.getElementById('contactPhone')?.value.trim();
      const interestPlan = document.getElementById('interestPlan')?.value;

      if (!companyName || !contactName || !contactPhone || contactPhone.replace(/\D/g, '').length < 10) {
        formFeedback.style.color = '#f87171';
        formFeedback.textContent = 'Por favor, preencha todos os campos corporativos e um WhatsApp válido.';
        return;
      }

      const lines = [
        'Olá! Quero contratar a *AVRE Intelligence* para a minha empresa.',
        '',
        `*Empresa:* ${companyName}`,
        `*Responsável:* ${contactName}`,
        `*WhatsApp:* ${contactPhone}`,
        `*Plano escolhido:* ${interestPlan}`,
      ];

      const waUrl = `https://wa.me/5521979284282?text=${encodeURIComponent(lines.join('\n'))}`;
      formFeedback.style.color = '#93c5fd';
      formFeedback.textContent = `Solicitação preparada para ${companyName} (${interestPlan}). Abrindo o WhatsApp da AVRE Intelligence...`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      contactForm.reset();
    });
  }

  // 8. AVRE Studio — Interactive Notebook Website Preview Switcher
  const studioNiches = {
    empresas: {
      brand: 'Sua Empresa',
      title: 'Soluções para\no seu negócio',
      desc: 'Qualidade, confiança e atendimento de excelência.',
      cta: 'Solicitar orçamento →',
      cards: ['Serviços', 'Diferenciais', 'Contato'],
    },
    lojas: {
      brand: 'Sua Loja',
      title: 'Vitrine moderna\n24h no ar',
      desc: 'Apresente seus produtos e receba pedidos direto no WhatsApp.',
      cta: 'Ver catálogo →',
      cards: ['Produtos', 'Destaques', 'Pedidos'],
    },
    clinicas: {
      brand: 'Sua Clínica',
      title: 'Confiança desde\no primeiro clique',
      desc: 'Estrutura profissional para especialidades e agendamentos.',
      cta: 'Agendar consulta →',
      cards: ['Especialidades', 'Estrutura', 'Agendar'],
    },
  };

  const studioTabs = document.querySelectorAll('.studio-niche-tab');
  const studioPreviewBox = document.getElementById('studioPreviewBox');
  let studioTimer = null;

  studioTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-studio-niche');
      const data = studioNiches[key];
      if (!data || tab.classList.contains('active')) return;

      studioTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (studioPreviewBox) {
        if (studioTimer) clearTimeout(studioTimer);
        studioPreviewBox.classList.add('is-switching');

        studioTimer = setTimeout(() => {
          const setEl = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.textContent = val;
          };
          setEl('studioMockBrand', data.brand);
          const titleEl = document.getElementById('studioMockTitle');
          if (titleEl) {
            titleEl.innerHTML = data.title.replace('\n', '<br />');
          }
          setEl('studioMockDesc', data.desc);
          setEl('studioMockCta', data.cta);
          setEl('studioMockCard1', data.cards[0]);
          setEl('studioMockCard2', data.cards[1]);
          setEl('studioMockCard3', data.cards[2]);
          studioPreviewBox.classList.remove('is-switching');
        }, 160);
      }
    });
  });

  // 9. AVRE Studio — Pre-select Solution & WhatsApp Order Form
  const studioPlanButtons = document.querySelectorAll('[data-studio-plan]');
  const studioPlanSelect = document.getElementById('studioPlan');
  const studioCompanyInput = document.getElementById('studioCompany');

  studioPlanButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetPlan = button.getAttribute('data-studio-plan');
      if (studioPlanSelect && targetPlan) {
        studioPlanSelect.value = targetPlan;
      }
      if (studioCompanyInput) {
        setTimeout(() => studioCompanyInput.focus({ preventScroll: true }), 450);
      }
    });
  });

  const studioOrderForm = document.getElementById('studioOrderForm');
  const studioFormFeedback = document.getElementById('studioFormFeedback');

  if (studioOrderForm && studioFormFeedback) {
    studioOrderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const company = document.getElementById('studioCompany')?.value.trim();
      const name = document.getElementById('studioName')?.value.trim();
      const phone = document.getElementById('studioPhone')?.value.trim();
      const plan = document.getElementById('studioPlan')?.value;
      const details = document.getElementById('studioDetails')?.value.trim();

      if (!company || !name || !phone || phone.replace(/\D/g, '').length < 10) {
        studioFormFeedback.style.color = '#f87171';
        studioFormFeedback.textContent = 'Por favor, preencha o nome da empresa, seu nome e um WhatsApp válido.';
        return;
      }

      const lines = [
        'Olá! Quero solicitar a criação de um site com a *AVRE Studio*.',
        '',
        `*Empresa/Negócio:* ${company}`,
        `*Responsável:* ${name}`,
        `*WhatsApp:* ${phone}`,
        `*Solução de interesse:* ${plan}`,
      ];
      if (details) {
        lines.push(`*Detalhes:* ${details}`);
      }

      const waUrl = `https://wa.me/5521979284282?text=${encodeURIComponent(lines.join('\n'))}`;
      studioFormFeedback.style.color = '#93c5fd';
      studioFormFeedback.textContent = `Pedido preparado para ${company}! Abrindo o WhatsApp da AVRE Studio...`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      studioOrderForm.reset();
    });
  }

  // 8. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }
});
