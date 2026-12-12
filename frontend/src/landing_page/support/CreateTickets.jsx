const SUPPORT_SECTIONS = [
  {
    title: "Account Opening",
    icon: "fa-solid fa-plus",
    defaultOpen: true,
    items: [
      "Resident individual",
      "Minor",
      "Non Resident Indian (NRI)",
      "Company, Partnership, HUF and LLP",
      "Payments and Orders",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-regular fa-circle-user",
    items: [
      "Your Profile",
      "Account modification",
      "Client Master Report (CMR) and Depository Participant (DP)",
      "Nomination",
      "Transfer and conversion of securities",
    ],
  },
  {
    title: "Kite",
    icon: "fa-brands fa-xing",
    items: [
      "IPO",
      "Trading FAQs",
      "Margin Trading Facility (MTF) and Margins",
      "Charts and orders",
      "Alerts and Nudges",
      "General",
    ],
  },
  {
    title: "Funds",
    icon: "fa-solid fa-indian-rupee-sign",
    items: [
      "Add money",
      "Withdraw money",
      "Add bank accounts",
      "eMandates",
    ],
  },
  {
    title: "Console",
    icon: "fa-brands fa-xbox",
    items: [
      "Portfolio",
      "Corporate actions",
      "Funds statement",
      "Reports",
      "Profile",
      "Segments",
    ],
  },
  {
    title: "Coin",
    icon: "fa-brands fa-btc",
    items: [
      "Mutual funds",
      "National Pension Scheme (NPS)",
      "Fixed Deposit (FD)",
      "Features on Coin",
      "Payments and Orders",
      "General",
    ],
  },
];

const CreateTickets = ({ searchQuery = "" }) => {
  const query = searchQuery.trim().toLowerCase();

  const filteredSections = SUPPORT_SECTIONS.map((section) => {
    if (!query) return section;
    const titleMatches = section.title.toLowerCase().includes(query);
    const matchingItems = section.items.filter((item) =>
      item.toLowerCase().includes(query)
    );
    if (titleMatches) return section;
    if (matchingItems.length > 0) return { ...section, items: matchingItems };
    return null;
  }).filter(Boolean);

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          {filteredSections.length === 0 ? (
            <div className="p-4 border rounded-3 text-center text-muted">
              No support topics matched &quot;{searchQuery}&quot;. Try another
              keyword.
            </div>
          ) : (
            filteredSections.map((section) => (
              <div className="accordion mb-3" key={section.title}>
                <details
                  className="accordion-item border rounded-3 overflow-hidden"
                  open={Boolean(query) || section.defaultOpen}
                >
                  <summary className="accordion-header d-flex justify-content-between align-items-center px-3 py-1 bg-white border-bottom">
                    <span className="fw-semibold py-2 accor_ICON">
                      <i className={section.icon}></i>
                      {section.title}
                    </span>

                    <svg
                      className="accordion-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ width: "18px", height: "18px" }}
                    >
                      <path d="m2 5 6 6 6-6" />
                    </svg>
                  </summary>

                  <div className="accordion-body arror_LIST py-3 bg-white">
                    <ul>
                      {section.items.map((item) => (
                        <li key={item}>
                          <a href="#support-topic">{item}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </div>
            ))
          )}
        </div>

        <div className="col-12 col-lg-4">
          <div className="accor_RIGHT mb-4">
            <ul>
              <li>
                <a href="#surveillance">
                  Surveillance measure on scrips - December 2026
                </a>
              </li>
              <li>
                <a href="#intraday">
                  Latest Intraday leverages and Square-off timings
                </a>
              </li>
            </ul>
          </div>

          <div className="arror_QUICK_LINK border">
            <h1>Quick Links</h1>
            <ol type="1" className="ps-5">
              <li className="border-bottom py-3">
                <a href="#track-account">Track account opening</a>
              </li>
              <li className="border-bottom py-3">
                <a href="#segment-activation">Track segment activation</a>
              </li>
              <li className="border-bottom py-3">
                <a href="#margins">Intraday margins</a>
              </li>
              <li className="border-bottom py-3">
                <a href="#manual">Kite user manual</a>
              </li>
              <li className="py-3">
                <a href="#ticket-guide">Learn how to create a ticket</a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTickets;
