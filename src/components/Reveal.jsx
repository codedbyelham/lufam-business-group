import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const wipeFrom = {
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
  bottom: 'inset(100% 0 0 0)',
};

/**
 * Reveals children once as they scroll into view.
 * variant="fade" lifts and fades; variant="wipe" uncovers the block like a curtain
 * (used for photography so images arrive with an editorial, cut-in feel).
 *
 * For wipes, the observed element is never clipped (a fully clipped element can fail
 * to register as visible); only an inner layer animates its clip-path.
 */
export default function Reveal({ children, delay = 0, y = 28, as = 'div', className, variant = 'fade', from = 'left' }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.div;
  const viewport = { once: true, margin: '-60px' };

  if (variant === 'wipe') {
    return (
      <Tag className={className} initial={reduce ? false : 'hidden'} whileInView="shown" viewport={viewport}>
        <motion.div
          className="reveal-wipe"
          variants={{
            hidden: { clipPath: wipeFrom[from] ?? wipeFrom.left },
            shown: { clipPath: 'inset(0 0% 0 0%)', transition: { duration: 1.3, delay, ease } },
          }}
        >
          {children}
        </motion.div>
      </Tag>
    );
  }

  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  );
}
