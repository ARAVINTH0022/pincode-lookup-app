function App() {
  const [pincode, setPincode] = React.useState('');
  const [postOffices, setPostOffices] = React.useState([]);
  const [filterQuery, setFilterQuery] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [pincodeMessage, setPincodeMessage] = React.useState('');
  const [searchedPincode, setSearchedPincode] = React.useState('');

  const handleLookupSubmit = (e) => {
    e.preventDefault();

    setErrorMsg('');
    setPincodeMessage('');
    setPostOffices([]);
    setFilterQuery('');

    const cleanPincode = pincode.trim();

    // 6-digit Pincode Validation
    if (cleanPincode.length !== 6 || !/^\d{6}$/.test(cleanPincode)) {
      setErrorMsg('Postal code must be a 6-digit number!');
      return;
    }

    setLoading(true);
    setSearchedPincode(cleanPincode);

    fetch(`https://api.postalpincode.in/pincode/${cleanPincode}`)
      .then(res => res.json())
      .then(data => {
        setLoading(false);
        if (data && data[0] && data[0].Status === 'Success') {
          setPostOffices(data[0].PostOffice || []);
          setPincodeMessage(data[0].Message || '');
        } else {
          setErrorMsg(data && data[0] ? data[0].Message : 'Error fetching pincode data.');
        }
      })
      .catch(err => {
        setLoading(false);
        console.error('API Error:', err);
        setErrorMsg('Failed to connect to Indian Postal Pincode API.');
      });
  };

  // Real-time Filtering by Post Office Name or Branch Type
  const filteredPostOffices = postOffices.filter(po => {
    const query = filterQuery.toLowerCase().trim();
    if (!query) return true;
    const nameMatch = po.Name && po.Name.toLowerCase().includes(query);
    const branchMatch = po.BranchType && po.BranchType.toLowerCase().includes(query);
    return nameMatch || branchMatch;
  });

  return (
    <div class="app-container">
      <header class="app-header">
        <h1><i class="fa-solid fa-map-pin"></i> Enter Pincode</h1>
      </header>

      {/* PINCODE FORM & LOOKUP BUTTON */}
      <section class="lookup-form-section">
        <form onSubmit={handleLookupSubmit} class="pincode-form">
          <input
            type="text"
            placeholder="Pincode (e.g. 110001)"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            class="pincode-input"
            maxLength={6}
          />
          <button type="submit" class="lookup-btn">
            Lookup
          </button>
        </form>

        {/* ERROR MESSAGE DISPLAY */}
        {errorMsg && (
          <p class="error-alert">
            ⚠️ {errorMsg}
          </p>
        )}
      </section>

      {/* LOADER SPINNER */}
      {loading && (
        <div class="loader-container">
          <div class="custom-spinner"></div>
          <p class="loader-text">Fetching Postal Pincode Data...</p>
        </div>
      )}

      {/* RESULTS DISPLAY SECTION */}
      {!loading && postOffices.length > 0 && (
        <main class="results-section">
          <div class="results-meta">
            <h2>Pincode: <span>{searchedPincode}</span></h2>
            <p class="message-tag"><strong>Message:</strong> {pincodeMessage || `Number of pincode(s) found: ${postOffices.length}`}</p>
          </div>

          {/* REAL-TIME FILTER INPUT */}
          <div class="filter-box-wrapper">
            <i class="fa-solid fa-magnifying-glass filter-icon"></i>
            <input
              type="text"
              placeholder="Filter by post office name..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              class="filter-input"
            />
          </div>

          {/* POST OFFICES GRID OR EMPTY FILTER MESSAGE */}
          {filteredPostOffices.length > 0 ? (
            <div class="post-offices-grid">
              {filteredPostOffices.map((po, index) => (
                <div key={index} class="po-card">
                  <div class="po-field"><strong>Name :</strong> {po.Name}</div>
                  <div class="po-field"><strong>Pincode :</strong> {po.Pincode || po.PINCode || searchedPincode}</div>
                  <div class="po-field"><strong>District :</strong> {po.District}</div>
                  <div class="po-field"><strong>State :</strong> {po.State}</div>
                </div>
              ))}
            </div>
          ) : (
            <div class="empty-filter-msg">
              Couldn’t find the postal data you’re looking for…
            </div>
          )}
        </main>
      )}
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
