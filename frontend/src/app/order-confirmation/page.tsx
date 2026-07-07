import Link from 'next/link';

export default function OrderConfirmationPage() {
  return (
    <>
      <div className="font-display flex flex-col min-h-screen bg-[#F8F8F8] text-[#111111]">

        <div className="layout-container flex h-full grow flex-col">

          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 bg-white px-6 md:px-20 lg:px-40 py-4 shadow-sm">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 text-black">
                <span className="material-symbols-outlined text-3xl text-primary">directions_bike</span>
                <h2 className="text-xl font-bold leading-tight tracking-tight italic uppercase text-[#111111]">PICKALTY <span className="text-primary">BIKES</span></h2>
              </div>
              <nav className="hidden md:flex items-center gap-8">
                <Link className="text-slate-400 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/produits">Boutique</Link>
                <Link className="text-slate-400 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/about">À Propos</Link>
                <Link className="text-slate-400 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/contact">Support</Link>
              </nav>
            </div>
            <div className="flex flex-1 justify-end gap-4">
              <div className="flex gap-2">
                <Link href="/cart" className="flex items-center justify-center rounded-lg h-10 w-10 bg-slate-100 text-[#111111] hover:bg-primary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-xl">shopping_cart</span>
                </Link>
              </div>
            </div>
          </header>

          <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 bg-[#F8F8F8]">
            <div className="max-w-[720px] w-full text-center space-y-8">

              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2 shadow-sm">
                  <span className="material-symbols-outlined text-5xl">check_circle</span>
                </div>
                <h1 className="text-[#111111] text-3xl md:text-4xl font-black italic uppercase tracking-tight">Commande Validée avec Succès</h1>
                <p className="text-primary text-lg font-black uppercase tracking-widest">N° de Commande: #PKT-782910</p>
              </div>

              <div className="bg-white rounded-[32px] shadow-lg border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                  <h3 className="text-[#111111] font-black uppercase italic text-lg">Résumé de la Commande</h3>
                  <span className="text-sm text-slate-500 font-bold">Effectuée le {new Date().toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-black border-b border-slate-200">
                        <th className="px-6 py-4">Article</th>
                        <th className="px-6 py-4 text-center">Quantité</th>
                        <th className="px-6 py-4 text-right">Prix</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="text-[#111111] font-bold italic">Trek Marlin 7 E-Bike</span>
                            <span className="text-[11px] text-slate-500 uppercase font-black">Performance Cycliste</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-500 font-bold">1</td>
                        <td className="px-6 py-4 text-right text-primary font-black">34 900 MAD</td>
                      </tr>
                    </tbody>
                    <tfoot className="bg-slate-50">
                      <tr>
                        <td className="px-6 py-4 text-slate-500 font-bold uppercase text-xs" colSpan={2}>Sous-total</td>
                        <td className="px-6 py-4 text-right text-[#111111] font-bold">34 900 MAD</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 text-slate-500 font-bold uppercase text-xs border-t border-slate-200" colSpan={2}>Livraison</td>
                        <td className="px-6 py-4 text-right text-primary border-t border-slate-200 font-black uppercase tracking-widest">OFFERTE</td>
                      </tr>
                      <tr>
                        <td className="px-6 py-6 text-[#111111] text-xl font-black uppercase italic" colSpan={2}>Total</td>
                        <td className="px-6 py-6 text-right text-primary text-2xl font-black">34 900 MAD</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div className="flex flex-col items-center gap-6 pt-4">
                <Link href="/produits" className="bg-primary hover:bg-accent text-white px-10 py-4 rounded-2xl font-black text-lg shadow-lg shadow-primary/20 transition-all flex items-center gap-2 uppercase tracking-widest italic">
                  Continuer mes Achats
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
                <p className="text-slate-550 text-sm max-w-md font-medium italic">
                  Un message de confirmation a été envoyé sur votre WhatsApp. Vous pouvez suivre l'état de votre livraison directement avec notre équipe support.
                </p>
              </div>
            </div>
          </main>

        </div>
      </div>
    </>
  );
}


