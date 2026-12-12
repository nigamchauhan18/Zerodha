import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-4">
        <div className="row mt-5">
          <div className="col">
            <Link to="/">
              <img
                src="media/images/logo.svg"
                alt="Logo"
                style={{ width: "74%" }}
              />
            </Link>
            <p className="pt-3">
              &copy; 2010 - 2026, Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>
          <div className="col footer_aTag">
            <p className="fw-bold">Account</p>
            <Link to="">Open demat account</Link> <br />
            <Link to="">Minor demat account</Link> <br />
            <Link to="">NRI demat account</Link> <br />
            <Link to="">HUF demat account</Link> <br />
            <Link to="">Commodity</Link> <br />
            <Link to="">Dematerialisation</Link> <br />
            <Link to="">Fund transfer</Link> <br />
            <Link to="">MTF</Link>
          </div>
          <div className="col footer_aTag">
            <p className="fw-bold">Support</p>
            <Link to="">Contact us</Link> <br />
            <Link to="support">Support portal</Link> <br />
            <Link to="">How to file Link complaint?</Link> <br />
            <Link to="">Status of your complaints</Link> <br />
            <Link to="">Bulletin</Link> <br />
            <Link to="">Circular</Link> <br />
            <Link to="">Z-Connect blog</Link> <br />
            <Link to="">Downloads</Link>
          </div>
          <div className="col footer_aTag">
            <p className="fw-bold">Company</p>
            <Link to="about">About</Link> <br />
            <Link to="">Philosophy</Link> <br />
            <Link to="">Press & media</Link> <br />
            <Link to="">Careers</Link> <br />
            <Link to="">Zerodha Cares (CSR)</Link> <br />
            <Link to="">Zerodha.tech</Link> <br />
            <Link to="">Open source</Link> <br />
            <Link to="">Referral program</Link>
          </div>
          <div className="col footer_aTag">
            <p className="fw-bold">Quick links</p>
            <Link to="">Upcoming IPOs</Link> <br />
            <Link to="">Brokerage charges</Link> <br />
            <Link to="">Market holidays</Link> <br />
            <Link to="">Economic calendar</Link> <br />
            <Link to="">Calculators</Link> <br />
            <Link to="">Markets</Link> <br />
            <Link to="">Sectors</Link> <br />
            <Link to="">Gift Nifty</Link>
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "12px" }}>
          <p>
            Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Limited – SEBI Registration no.:
            IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address:
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>
          <p>
            Procedure to file Link complaint on SEBI SCORES/SMARTODR: Register on
            SCORES portal & SMARTODR. Mandatory details for filing complaints on
            SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of grievances
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors. KYC is one time exercise while
            dealing in securities markets - once KYC is done through Link SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not
            undergo the same process again when you approach another
            intermediary." Dear Investor, if you are subscribing to an IPO,
            there is no need to issue Link cheque. Please write the Bank account
            number and sign the IPO application form to authorize your bank to
            make payment in case of allotment. In case of non allotment the
            funds will remain in your bank account. As Link business we don't give
            stock tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and
            offering such services, please create Link ticket here.
          </p>
          <p>
            *Customers availing insurance advisory services offered by Ditto
            (Tacterial Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>
          <p>
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Zerodha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely as Link
            distributor for these products. Any disputes arising with respect to
            such distribution activity will not have access to SEBI SCORES/ODR,
            Exchange Investor Grievance Redressal Forum, or Arbitration
            mechanism. Fixed deposits are regulated by the Reserve Bank of India
            (RBI).
          </p>
        </div>
        <div className="footer_LINK">
          <ul>
            <li>
              <Link to="">NSE</Link>
            </li>
            <li>
              <Link to="">BSE</Link>
            </li>
            <li>
              <Link to="">MCX</Link>
            </li>
            <li>
              <Link to="">MSEI</Link>
            </li>
            <li>
              <Link to="">Terms & conditions</Link>
            </li>
            <li>
              <Link to="">Policies & procedures</Link>
            </li>
            <li>
              <Link to="">Privacy policy</Link>
            </li>
            <li>
              <Link to="">Disclosure</Link>
            </li>
            <li>
              <Link to="">For investor's attention</Link>
            </li>
            <li>
              <Link to="">Investor charter</Link>
            </li>
            <li>
              <Link to="">Sitemap</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
