import { Link } from 'react-router-dom'
import { Twitter, Instagram, Youtube, Facebook } from 'lucide-react'

const footerLinks = [
  { label: '首页', path: '/' },
  { label: '小组分析', path: '/groups' },
  { label: '夺冠预测', path: '/predictions' },
]

const socialIcons = [
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Youtube, label: 'YouTube' },
  { Icon: Facebook, label: 'Facebook' },
]

export default function Footer() {
  return (
    <footer className="w-full bg-dark-surface pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Column 1 - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-brand-gold flex items-center justify-center">
                <span className="font-teko font-bold text-brand-blue text-lg leading-none">26</span>
              </div>
              <span className="font-teko font-semibold text-white text-lg tracking-wide">
                2026 FIFA WORLD CUP
              </span>
            </div>
            <p className="font-inter text-sm text-text-muted">
              USA &middot; CANADA &middot; MEXICO
            </p>
          </div>

          {/* Column 2 - Navigation */}
          <div>
            <h4 className="font-inter font-semibold text-[13px] uppercase text-text-muted tracking-[1px] mb-4">
              导航
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-inter text-[15px] text-text-secondary hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Info */}
          <div>
            <h4 className="font-inter font-semibold text-[13px] uppercase text-text-muted tracking-[1px] mb-4">
              关于
            </h4>
            <p className="font-inter text-[15px] text-text-secondary mb-1">
              2026年6月11日—7月19日
            </p>
            <p className="font-inter text-[15px] text-text-secondary">
              48支球队 &middot; 104场比赛 &middot; 16座球场
            </p>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-border-dark pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-[13px] text-text-muted">
            &copy; 2026 FIFA World Cup Analysis. 数据仅供娱乐参考。
          </p>
          <div className="flex items-center gap-4">
            {socialIcons.map(({ Icon, label }) => (
              <span
                key={label}
                className="text-text-muted hover:text-white transition-colors duration-300 cursor-pointer"
                aria-label={label}
              >
                <Icon size={20} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
