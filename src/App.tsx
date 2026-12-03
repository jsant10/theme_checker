function App() {
  return (
    <>
      <header>
        <h1>Theme Contrast Checker</h1>
        <p>
          <strong>Project status: re-scaffolded.</strong> This now scans the live DOM of
          whatever page you're on (via a future bookmarklet/extension), rather than parsing
          pasted CSS/JSON tokens. The color math and DOM-scanning modules are being built out
          in <code>src/lib/</code> — there's no UI here yet.
        </p>
      </header>
    </>
  )
}

export default App
