const Footer = () => (
  <footer className="bg-green-dark text-primary-foreground/80 py-12 mt-12">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-4 gap-8">
      <div>
        <div className="flex items-baseline mb-3">
          <span className="font-poppins font-black text-lg text-primary-foreground">Pashu</span>
          <span className="font-poppins font-black text-lg text-yellow">Bazaar</span>
        </div>
        <p className="text-xs text-primary-foreground/50 font-nunito">South India's trusted livestock & pets marketplace. 100% verified listings.</p>
      </div>
      <div>
        <h4 className="font-poppins font-bold text-sm mb-3 text-primary-foreground">Buy Animals</h4>
        <ul className="space-y-1.5 text-xs font-nunito text-primary-foreground/50">
          <li>Cattle</li><li>Buffaloes</li><li>Goats</li><li>Poultry</li><li>Dogs & Cats</li>
        </ul>
      </div>
      <div>
        <h4 className="font-poppins font-bold text-sm mb-3 text-primary-foreground">Sellers</h4>
        <ul className="space-y-1.5 text-xs font-nunito text-primary-foreground/50">
          <li>Post a Listing</li><li>ML Verification</li><li>Pricing Guide</li><li>Seller Dashboard</li>
        </ul>
      </div>
      <div>
        <h4 className="font-poppins font-bold text-sm mb-3 text-primary-foreground">Company</h4>
        <ul className="space-y-1.5 text-xs font-nunito text-primary-foreground/50">
          <li>About Us</li><li>Contact</li><li>Terms of Service</li><li>Privacy Policy</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-primary-foreground/10 text-center text-xs text-primary-foreground/30 font-nunito">
      © 2026 PashuBazaar. All rights reserved.
    </div>
  </footer>
);

export default Footer;
