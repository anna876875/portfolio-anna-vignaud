import Link from 'next/link'
import MascotLoader from '@/components/3d/mascot/MascotLoader'

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--sp-8)',
        padding: 'var(--sp-8)',
        backgroundColor: '#ffffff',
        textAlign: 'center',
      }}
    >
      <MascotLoader size={220} force="embarrassed" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)', maxWidth: 400 }}>
        <p
          className="hig-caption2 font-semibold uppercase tracking-[0.12em]"
          style={{ color: 'var(--color-label-3)' }}
        >
          Erreur 404
        </p>
        <h1
          className="hig-title1 font-bold"
          style={{ color: 'var(--color-label)', letterSpacing: '-0.02em' }}
        >
          Cette page n'existe pas.
        </h1>
        <p className="hig-body" style={{ color: 'var(--color-label-2)' }}>
          Désolée, je n'ai rien trouvé à cette adresse. Elle a peut-être été déplacée ou supprimée.
        </p>
      </div>

      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 24px',
          borderRadius: 100,
          background: 'var(--color-label)',
          color: '#ffffff',
          fontFamily: 'var(--font-inter)',
          fontSize: 15,
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        Retour à l'accueil
      </Link>
    </main>
  )
}
