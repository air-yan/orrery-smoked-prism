import { Modal, type App } from 'obsidian';
import { GITHUB_ISSUES_URL, ORRERY_GROUP_URL } from './ui-contracts';

export type CommunityLang = 'zh' | 'en';

/**
 * Lossless offline PNG of the Orrery App WeCom group permanent QR code
 * (396x396 RGBA PNG, 10,391 bytes, SHA-256 verified in tests/ui-contracts.test.mjs).
 * Embedded as a static local data URI so the plugin makes zero network requests
 * and loads zero remote images at runtime.
 */
export const ORRERY_GROUP_QR_SHA256 = '8a4ee15bf5acfba84a09c9c9af7b62adf20d39a2d28f5cd531d75a0990d8ef22';
export const ORRERY_GROUP_QR_DATA_URI = 'data:image/png;base64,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Ol5UOdUHVZ8qN5fdkHd6p+rMjmmXGYY64pBzI8CvZTeUKILArAQoGLPixpgR8P61DFUIQGAeAhSMeThjpSfAzIJhAIGyCVAwys5fUd4zsygqXTgLgWMIUDAYFBCAAAQgIBGgYEiYEIIABCAAATq9GQMQgAAE2iPAO73byzkRQwACEJiPAEtS87HGEgQgAIGiCQR3eqtRqx2b3nLe/qn6VDk1XlUfcnsTOHjwYPfss8929p/29+KLL3YvvfRS97e//W34W16vfvWrO/t7wxve0L3xjW/sTjjhhO6UU07pTj755OG/c81LINXnY53dkE7veYkdsRaz0zv6Mww18d5yarJUu6o+VS6VXdW/UuWsCOzfv7977LHHukcffbT785//vHUoVkTe+973dmeffXZ33nnnDYWFKy6BVJ+PhgpG0DMMCsbOztqRH7PRLNUHIu7HPI32//znP93jjz/efeMb3xiKhf3vWNcrX/nK7txzz+2uuOKK7qyzzoplpnm9qT4fFIyNQ29BwaBgFPvlZIXhvvvu626++ebut7/97exx2HLVpz71qe5DH/pQZ4WEy48ABSOcpbgkxQwjZEaQ28C0YRISR/jwKvNOKxQ33nhjkkJxNLGTTjppKFq2XMXlQyC3z2WFzzAoGCFftLkNTArG5i8ce3B91VVXdT/5yU98vpkctdhS1Ve+8pXuTW96k6PWNlXl9rmkYAzjkDfutflxLDPqL3/5y93b3/72LIuFEbXnJ29961uHZTIuCNRIIPozjBqhEdO8BP7+9793l112Wffwww+7GH7ta1877HQ6/vjjB32m3/5su63XdeWVV3Z33HEHzza8gKLHm0CeS1LeUaKvLQK///3vuw984APdgQMHggJ/xzve0Z1++undO9/5zu4tb3nL8LfuAbU9RDd7v/rVr7pnnnmm+9nPftY9/fTT3b/+9a8g2+973/u6hx566HBhClLCTRCIQ4CCEYcrWlMRsC/vM888c/gSn3JZkbj00ku7Cy64YGjC2+aymYfNbL773e8OfR1Tt+xagXriiSeGhkAuCBROIP622lSAvB+aeevz5qL65y3nHcdSX0ixsOa6G264YWiyi3FZl/jtt9/eff3rX58067Ci8dRTT2XV8Oc9DlLpU/O8rX8xH3qL22DVUGPKUTBUuuqAU/V5y6n+ect5x2H6rDv71FNPlWcW9oV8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';

export interface CommunityQrCopy {
  tag: string;
  cardTitle: string;
  cardDesc: string;
  compactTitle: string;
  compactDesc: string;
  zoomHint: string;
  zoomAriaLabel: string;
  qrAlt: string;
  issuesLink: string;
  modalTitle: string;
  modalHint: string;
  modalBrowserLink: string;
}

export const COMMUNITY_QR_COPY: Record<CommunityLang, CommunityQrCopy> = {
  zh: {
    tag: '友情链接',
    cardTitle: 'Orrery × Obsidian 交流群',
    cardDesc: '交流 Obsidian 知识库整理、反馈插件问题，或关注 Orrery App 内测进展。微信扫码直接进群，零广告。',
    compactTitle: '友情链接 · Orrery × Obsidian 交流群',
    compactDesc: '交流知识库整理、反馈插件问题，或关注 Orrery App 内测。',
    zoomHint: '点右侧二维码放大 ↘',
    zoomAriaLabel: '放大查看 Orrery × Obsidian 交流群二维码',
    qrAlt: 'Orrery × Obsidian 交流群微信二维码',
    issuesLink: 'GitHub issues ↗',
    modalTitle: 'Orrery × Obsidian 交流群',
    modalHint: '手机微信扫码直接进 Orrery × Obsidian 交流群，无需先加好友。',
    modalBrowserLink: '在浏览器中打开群页面 ↗'
  },
  en: {
    tag: 'Friend link · Chinese WeChat',
    cardTitle: 'Orrery × Obsidian community group',
    cardDesc: 'For English bug reports and feature ideas, please use GitHub issues. Chinese-speaking users can scan the QR code to join the WeChat group.',
    compactTitle: 'Friend link · Orrery × Obsidian group (Chinese WeChat)',
    compactDesc: 'English users: please use GitHub issues below. Tap the QR to zoom the Chinese WeChat group code.',
    zoomHint: 'Zoom Chinese WeChat QR ↘',
    zoomAriaLabel: 'Zoom Chinese WeChat QR code for Orrery × Obsidian group',
    qrAlt: 'Orrery × Obsidian Chinese WeChat group QR code',
    issuesLink: 'GitHub issues ↗',
    modalTitle: 'Orrery × Obsidian group (Chinese WeChat)',
    modalHint: 'Chinese-speaking WeChat group. English users: please use GitHub issues.',
    modalBrowserLink: 'Open group page in browser ↗'
  }
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function createSvgNode(
  doc: Document,
  tag: string,
  attrs: Record<string, string | number>,
  children?: SVGElement[]
): SVGElement {
  const node = doc.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (children) {
    for (const child of children) {
      node.appendChild(child);
    }
  }
  return node;
}

export function createOrreryBrandMarkSvg(
  doc: Document,
  size: number,
  extraClass?: string
): SVGElement {
  const svgClass = extraClass ? `op-comm-brand-svg ${extraClass}` : 'op-comm-brand-svg';
  return createSvgNode(
    doc,
    'svg',
    {
      class: svgClass,
      width: size,
      height: size,
      viewBox: '0 0 256 256',
      fill: 'none',
      focusable: 'false',
      'aria-hidden': 'true'
    },
    [
      createSvgNode(doc, 'circle', {
        class: 'op-comm-brand-ring',
        cx: 128,
        cy: 129.5,
        r: 75,
        stroke: 'currentColor',
        'stroke-width': 20.5
      }),
      createSvgNode(doc, 'path', {
        class: 'op-comm-brand-arc',
        d: 'M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75',
        stroke: 'currentColor',
        'stroke-width': 12.5,
        'stroke-linecap': 'round'
      }),
      createSvgNode(doc, 'circle', {
        class: 'op-comm-brand-node',
        cx: 163,
        cy: 103.5,
        r: 13.5,
        'stroke-width': 1
      }),
      createSvgNode(doc, 'ellipse', {
        class: 'op-comm-brand-glint',
        cx: 159,
        cy: 99.5,
        rx: 4.25,
        ry: 3,
        fill: '#ECFEFF',
        'fill-opacity': 0.45
      })
    ]
  );
}

export function renderCommunityBrandBadge(
  parent: HTMLElement,
  variant: 'card' | 'compact' = 'card'
): HTMLDivElement {
  const doc = parent.ownerDocument;
  const badge = parent.createDiv({
    cls: variant === 'compact' ? 'op-comm-badge is-compact' : 'op-comm-badge',
    attr: { 'aria-hidden': 'true' }
  });
  const px = variant === 'compact' ? 24 : 38;
  badge.appendChild(createOrreryBrandMarkSvg(doc, px));
  return badge;
}

export class OrreryCommunityQrModal extends Modal {
  private readonly lang: CommunityLang;

  constructor(app: App, lang: CommunityLang = 'zh') {
    super(app);
    this.lang = lang === 'en' ? 'en' : 'zh';
  }

  onOpen(): void {
    const copy = COMMUNITY_QR_COPY[this.lang];
    this.modalEl.addClass('op-community-qr-modal');
    this.setTitle(copy.modalTitle);
    this.titleEl.addClass('op-comm-modal-title');
    this.titleEl.prepend(
      createOrreryBrandMarkSvg(this.titleEl.ownerDocument, 20, 'op-comm-modal-brand-svg')
    );

    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass('op-community-qr-root');

    const plate = contentEl.createDiv({ cls: 'op-comm-modal-plate' });
    plate.createEl('img', {
      cls: 'op-comm-modal-qr',
      attr: {
        src: ORRERY_GROUP_QR_DATA_URI,
        alt: copy.qrAlt,
        width: '220',
        height: '220',
        decoding: 'async'
      }
    });

    contentEl.createEl('p', {
      cls: 'op-comm-modal-hint',
      text: copy.modalHint
    });

    const linksRow = contentEl.createDiv({ cls: 'op-comm-modal-links' });
    if (this.lang === 'en') {
      linksRow.createEl('a', {
        cls: 'op-dash-community-link',
        text: copy.issuesLink,
        attr: {
          href: GITHUB_ISSUES_URL,
          target: '_blank',
          rel: 'noopener noreferrer'
        }
      });
    }
    linksRow.createEl('a', {
      cls: 'op-comm-modal-browser-link',
      text: copy.modalBrowserLink,
      attr: {
        href: ORRERY_GROUP_URL,
        target: '_blank',
        rel: 'noopener noreferrer'
      }
    });
  }

  onClose(): void {
    this.contentEl.empty();
  }
}

export interface CommunityFriendCardOptions {
  app: App;
  lang: CommunityLang;
  variant: 'dashboard' | 'settings';
}

export function renderCommunityFriendCard(
  parent: HTMLElement,
  opts: CommunityFriendCardOptions
): HTMLDivElement {
  const lang: CommunityLang = opts.lang === 'en' ? 'en' : 'zh';
  const copy = COMMUNITY_QR_COPY[lang];
  const isCompact = opts.variant === 'settings';

  const openModal = (): void => {
    new OrreryCommunityQrModal(opts.app, lang).open();
  };

  const card = parent.createDiv({
    cls: isCompact ? 'op-comm-card is-compact' : 'op-dash-card op-comm-card'
  });

  renderCommunityBrandBadge(card, isCompact ? 'compact' : 'card');

  const copyEl = card.createDiv({ cls: 'op-comm-copy' });
  if (!isCompact) {
    copyEl.createSpan({ cls: 'op-comm-tag', text: copy.tag });
    copyEl.createEl('h3', { cls: 'op-comm-title', text: copy.cardTitle });
    copyEl.createEl('p', { cls: 'op-comm-desc', text: copy.cardDesc });
  } else {
    copyEl.createDiv({ cls: 'op-comm-title', text: copy.compactTitle });
    copyEl.createEl('p', { cls: 'op-comm-desc', text: copy.compactDesc });
  }

  const actions = copyEl.createDiv({ cls: 'op-comm-actions' });
  if (lang === 'en' && !isCompact) {
    actions.createEl('a', {
      cls: 'op-dash-community-link',
      text: copy.issuesLink,
      attr: {
        href: GITHUB_ISSUES_URL,
        target: '_blank',
        rel: 'noopener noreferrer'
      }
    });
  }
  const zoomBtn = actions.createEl('button', {
    cls: 'op-comm-zoom-link',
    text: copy.zoomHint,
    attr: {
      type: 'button'
    }
  });
  zoomBtn.addEventListener('click', openModal);

  const qrWrap = card.createDiv({ cls: 'op-comm-qr-wrap' });
  const qrSize = isCompact ? '50' : '74';
  const qrBtn = qrWrap.createEl('button', {
    cls: isCompact ? 'op-comm-qr-btn is-compact' : 'op-comm-qr-btn',
    attr: {
      type: 'button',
      'aria-label': copy.zoomAriaLabel,
      title: copy.zoomAriaLabel
    }
  });
  qrBtn.createEl('img', {
    cls: 'op-comm-qr-img',
    attr: {
      src: ORRERY_GROUP_QR_DATA_URI,
      alt: copy.qrAlt,
      width: qrSize,
      height: qrSize,
      decoding: 'async'
    }
  });
  qrBtn.addEventListener('click', openModal);

  return card;
}
