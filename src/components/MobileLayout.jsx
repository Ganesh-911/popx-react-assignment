function MobileLayout({ children }) {
  return (
    <div className="app-wrapper">
      <main className="mobile-container">
        {children}
      </main>
    </div>
  );
}

export default MobileLayout;