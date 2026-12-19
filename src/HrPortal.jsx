import React from 'react';
import {
  DEFAULT_COMPANY,
  DEFAULT_EMPLOYEE,
  DEFAULT_SAVED_RECORDS,
  LETTER_GROUPS,
  calculateSalaryBreakup,
  calculateTenureText,
  formatINR,
  formatIndianDate,
} from './hrData';
import './hrPortal.css';

const RECORDS_STORAGE_KEY = 'svm_hr_records_v1';

function loadSavedRecords() {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) return DEFAULT_SAVED_RECORDS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_SAVED_RECORDS;
  } catch {
    return DEFAULT_SAVED_RECORDS;
  }
}

function CompanyStamp({ companyName }) {
  const shortName = (companyName || 'SVM IT SOLUTIONS').toUpperCase();
  return (
    <svg className="hr-stamp" viewBox="0 0 140 140" aria-label="Company Authorized Stamp">
      <circle cx="70" cy="70" r="62" fill="none" stroke="#1e3a8a" strokeWidth="3" opacity="0.82" />
      <circle cx="70" cy="70" r="54" fill="none" stroke="#1e3a8a" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.82" />
      <circle cx="70" cy="70" r="34" fill="none" stroke="#1e3a8a" strokeWidth="1.2" opacity="0.82" />
      <defs>
        <path id="stampTopArc" d="M 22,70 A 48,48 0 1,1 118,70" />
        <path id="stampBottomArc" d="M 118,74 A 48,48 0 1,1 22,74" />
      </defs>
      <text fill="#1e3a8a" fontSize="9.5" fontWeight="700" letterSpacing="1.6" opacity="0.88">
        <textPath href="#stampTopArc" startOffset="50%" textAnchor="middle">
          {shortName}
        </textPath>
      </text>
      <text fill="#1e3a8a" fontSize="8.2" fontWeight="700" letterSpacing="1.4" opacity="0.88">
        <textPath href="#stampBottomArc" startOffset="50%" textAnchor="middle">
          LUCKNOW • INDIA
        </textPath>
      </text>
      <text x="70" y="67" textAnchor="middle" fill="#1e3a8a" fontSize="8" fontWeight="800" letterSpacing="0.8">
        AUTHORIZED
      </text>
      <text x="70" y="79" textAnchor="middle" fill="#1e3a8a" fontSize="8" fontWeight="800" letterSpacing="0.8">
        SIGNATORY
      </text>
    </svg>
  );
}

function CursiveSignature({ name }) {
  return (
    <div className="hr-signature-wrap">
      <svg className="hr-signature-svg" viewBox="0 0 210 56" aria-label={`Signature of ${name}`}>
        <path
          d="M14,42 C20,18 30,10 34,36 C37,20 48,12 52,35 C58,28 65,24 72,32 C82,22 92,36 105,27 C115,20 118,38 130,29 C140,22 148,34 166,28 C176,25 188,24 196,26"
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20,46 C64,42 124,41 184,43"
          fill="none"
          stroke="#0f172a"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span className="hr-signature-script">{name}</span>
    </div>
  );
}

function getLetterDateAndRef(letterId, emp) {
  const map = {
    offer: { date: emp.offerDate, ref: `SVM/HR/2025/OFF-${emp.empId.slice(-3)}` },
    appointment: { date: emp.joiningDate, ref: `SVM/HR/2025/APT-${emp.empId.slice(-3)}` },
    nda: { date: emp.joiningDate, ref: `SVM/HR/2025/NDA-${emp.empId.slice(-3)}` },
    'intern-offer': { date: emp.internStartDate, ref: `SVM/INT/2026/OFF-${emp.empId.slice(-3)}` },
    'intern-certificate': { date: emp.internEndDate, ref: `SVM/INT/2026/CERT-${emp.empId.slice(-3)}` },
    confirmation: { date: emp.confirmationDate, ref: `SVM/HR/2025/CNF-${emp.empId.slice(-3)}` },
    payslip: { date: emp.lastWorkingDate, ref: `SVM/PAY/2026/${emp.empId.slice(-3)}` },
    increment: { date: emp.incrementDate, ref: `SVM/HR/2026/INC-${emp.empId.slice(-3)}` },
    bonafide: { date: emp.incrementDate, ref: `SVM/HR/2026/BON-${emp.empId.slice(-3)}` },
    warning: { date: emp.incrementDate, ref: `SVM/HR/2026/WRN-${emp.empId.slice(-3)}` },
    resignation: { date: emp.resignationDate, ref: `SVM/HR/2026/RES-${emp.empId.slice(-3)}` },
    'noc-clearance': { date: emp.lastWorkingDate, ref: `SVM/HR/2026/CLR-${emp.empId.slice(-3)}` },
    relieving: { date: emp.relievingDate, ref: `SVM/HR/2026/REL-${emp.empId.slice(-3)}` },
    experience: { date: emp.relievingDate, ref: `SVM/HR/2026/EXP-${emp.empId.slice(-3)}` },
    fnf: { date: emp.relievingDate, ref: `SVM/FIN/2026/FNF-${emp.empId.slice(-3)}` },
  };
  return map[letterId] || { date: emp.relievingDate, ref: `SVM/HR/2026/${emp.empId.slice(-3)}` };
}

function LetterBody({ letterId, company, emp }) {
  const salary = calculateSalaryBreakup(emp.monthlyGross);
  const incMultiplier = 1 + (Number(emp.incrementPercent) || 0) / 100;
  const newGross = Math.round(salary.gross * incMultiplier);
  const newSalary = calculateSalaryBreakup(newGross);
  const tenure = calculateTenureText(emp.joiningDate, emp.lastWorkingDate);

  switch (letterId) {
    case 'offer':
      return (
        <>
          <h2 className="hr-doc-title">OFFER OF EMPLOYMENT</h2>
          <p>
            <strong>To,</strong><br />
            <strong>{emp.name}</strong><br />
            S/o {emp.fatherName}<br />
            {emp.address}<br />
            Email: {emp.email} | Phone: {emp.phone}
          </p>
          <p><strong>Subject:</strong> Offer of Employment for the position of <strong>{emp.designation}</strong></p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            Further to your recent interviews and discussions with us, we are pleased to offer you the position of{' '}
            <strong>{emp.designation}</strong> in the <strong>{emp.department}</strong> department at{' '}
            <strong>{company.name}</strong>.
          </p>
          <p>Your employment will be governed by the following key terms:</p>
          <ul className="hr-list">
            <li><strong>Date of Joining:</strong> On or before <strong>{formatIndianDate(emp.joiningDate)}</strong></li>
            <li><strong>Work Mode & Location:</strong> {company.workMode} (Head Office: {company.address})</li>
            <li><strong>Working Hours:</strong> {company.workingHours}</li>
            <li><strong>Probation Period:</strong> {company.probationMonths} months from the date of joining</li>
            <li><strong>Notice Period:</strong> {company.noticeDays} days post confirmation (15 days during probation)</li>
            <li><strong>Annual Compensation (CTC):</strong> <strong>{formatINR(salary.annualCtc)}</strong> per annum ({formatINR(salary.gross)} per month)</li>
          </ul>

          <h3 className="hr-subhead">Annexure A — Monthly & Annual Compensation Structure</h3>
          <table className="hr-table">
            <thead>
              <tr><th>Salary Component</th><th className="num">Monthly (INR)</th><th className="num">Annual (INR)</th></tr>
            </thead>
            <tbody>
              <tr><td>Basic Salary (50%)</td><td className="num">{formatINR(salary.basic)}</td><td className="num">{formatINR(salary.basic * 12)}</td></tr>
              <tr><td>House Rent Allowance (HRA - 25%)</td><td className="num">{formatINR(salary.hra)}</td><td className="num">{formatINR(salary.hra * 12)}</td></tr>
              <tr><td>Conveyance & Remote Work Allowance (10%)</td><td className="num">{formatINR(salary.conveyance)}</td><td className="num">{formatINR(salary.conveyance * 12)}</td></tr>
              <tr><td>Special Allowance (15%)</td><td className="num">{formatINR(salary.special)}</td><td className="num">{formatINR(salary.special * 12)}</td></tr>
              <tr className="total"><td>Total Gross Compensation (CTC)</td><td className="num">{formatINR(salary.gross)}</td><td className="num">{formatINR(salary.annualCtc)}</td></tr>
            </tbody>
          </table>
          <p>
            Please sign and return a scanned copy of this letter as a token of your acceptance. A formal Appointment Letter
            and NDA will be issued on your joining date. We look forward to welcoming you to {company.name}.
          </p>
        </>
      );

    case 'appointment':
      return (
        <>
          <h2 className="hr-doc-title">APPOINTMENT LETTER & EMPLOYMENT AGREEMENT</h2>
          <p>
            <strong>Employee Name:</strong> {emp.name} (Employee ID: <strong>{emp.empId}</strong>)<br />
            <strong>Designation:</strong> {emp.designation} | <strong>Department:</strong> {emp.department}<br />
            <strong>Date of Joining:</strong> {formatIndianDate(emp.joiningDate)}
          </p>
          <p>Dear <strong>{emp.name}</strong>,</p>
          <p>
            With reference to your acceptance of our Offer Letter dated {formatIndianDate(emp.offerDate)},{' '}
            <strong>{company.name}</strong> is pleased to formally appoint you as <strong>{emp.designation}</strong>{' '}
            effective from <strong>{formatIndianDate(emp.joiningDate)}</strong> on the following terms and conditions:
          </p>
          <ol className="hr-list">
            <li><strong>Work Mode & Timings:</strong> Your primary mode of work is <strong>{company.workMode}</strong>. Standard working schedule is {company.workingHours}.</li>
            <li><strong>Compensation:</strong> Your gross monthly remuneration shall be <strong>{formatINR(salary.gross)}</strong> ({formatINR(salary.annualCtc)} per annum), credited on or before the 7th of each succeeding month.</li>
            <li><strong>Probation & Confirmation:</strong> You will be on probation for <strong>{company.probationMonths} months</strong>. Upon satisfactory performance, your services will be confirmed in writing.</li>
            <li><strong>Leave Policy:</strong> Post confirmation, you are entitled to <strong>{company.annualLeaves} paid leaves</strong> per calendar year with prior manager approval.</li>
            <li><strong>Confidentiality & IP Rights:</strong> All source code, software architectures, client data, and deliverables created during your tenure shall remain the exclusive intellectual property of {company.name}.</li>
            <li><strong>Notice Period & Separation:</strong> Post confirmation, either party may terminate this agreement by giving <strong>{company.noticeDays} days’ written notice</strong> or salary in lieu thereof.</li>
            <li><strong>Governing Law:</strong> This agreement shall be governed by the laws of India, with exclusive jurisdiction of the courts in <strong>{company.jurisdiction}</strong>.</li>
          </ol>
          <p>Please sign below to acknowledge your acceptance of these terms.</p>
        </>
      );

    case 'intern-offer': {
      const stipendNum = Number(emp.stipend) || 0;
      return (
        <>
          <h2 className="hr-doc-title">INTERNSHIP OFFER LETTER</h2>
          <p>
            <strong>To,</strong><br />
            <strong>{emp.name}</strong><br />
            S/o {emp.fatherName}<br />
            {emp.address}<br />
            Email: {emp.email} | Phone: {emp.phone}
          </p>
          <p><strong>Subject:</strong> Offer of Internship as <strong>{emp.designation} Intern</strong></p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            We are delighted to offer you an internship opportunity at <strong>{company.name}</strong> as a{' '}
            <strong>{emp.designation} Intern</strong> in the <strong>{emp.department}</strong> team.
          </p>
          <ul className="hr-list">
            <li><strong>Internship Duration:</strong> {emp.internshipDuration} ({formatIndianDate(emp.internStartDate)} to {formatIndianDate(emp.internEndDate)})</li>
            <li><strong>Work Mode:</strong> {company.workMode}</li>
            <li><strong>Assigned Project:</strong> {emp.projectTitle}</li>
            <li><strong>Reporting Mentor:</strong> {emp.mentorName}</li>
            <li>
              <strong>Monthly Stipend:</strong>{' '}
              {stipendNum > 0 ? <strong>{formatINR(stipendNum)} / month</strong> : <strong>Unpaid / Learning-Based Internship</strong>}
            </li>
            <li><strong>Working Schedule:</strong> {company.workingHours}</li>
          </ul>
          <p>
            During your internship, you will be expected to follow company coding standards, maintain strict
            confidentiality of all proprietary code and client data, and submit regular progress updates to your mentor.
          </p>
          <p>
            Upon successful completion of the internship and project deliverables, you will be awarded an official{' '}
            <strong>Internship Completion Certificate</strong>. Please sign below to accept this offer.
          </p>
        </>
      );
    }

    case 'nda':
      return (
        <>
          <h2 className="hr-doc-title">NON-DISCLOSURE & CONFIDENTIALITY AGREEMENT (NDA)</h2>
          <p>
            This Non-Disclosure Agreement (“Agreement”) is entered into on <strong>{formatIndianDate(emp.joiningDate)}</strong>{' '}
            between <strong>{company.name}</strong>, having its office at {company.address} (“Company”), and{' '}
            <strong>{emp.name}</strong>, S/o {emp.fatherName}, residing at {emp.address} (“Employee”, ID: {emp.empId}).
          </p>
          <ol className="hr-list">
            <li><strong>Confidential Information:</strong> Includes all proprietary source code, repositories, API keys, client lists, pricing, business strategies, technical architectures, and internal documents accessed during your role as <strong>{emp.designation}</strong>.</li>
            <li><strong>Non-Disclosure Obligations:</strong> The Employee agrees not to copy, share, publish, or disclose any Confidential Information to any third party during employment or for <strong>3 years</strong> following separation.</li>
            <li><strong>Remote Work Security ({company.workMode}):</strong> The Employee shall maintain strict security hygiene on work devices, use authorized repositories only, and never store client/company code on unauthorized personal cloud drives.</li>
            <li><strong>Intellectual Property:</strong> All inventions, software, and documentation developed for the Company are “work made for hire” and belong solely to {company.name}.</li>
            <li><strong>Return of Assets:</strong> Upon exit, all credentials, codebases, and company assets must be returned and permanently deleted from personal devices.</li>
          </ol>
          <p>Signed and accepted by both parties on the date mentioned above.</p>
        </>
      );

    case 'confirmation':
      return (
        <>
          <h2 className="hr-doc-title">PROBATION CONFIRMATION LETTER</h2>
          <p>
            <strong>To:</strong> {emp.name} (Employee ID: {emp.empId})<br />
            <strong>Designation:</strong> {emp.designation} | <strong>Department:</strong> {emp.department}
          </p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            Following your successful completion of the {company.probationMonths}-month probation period starting from{' '}
            <strong>{formatIndianDate(emp.joiningDate)}</strong>, the management of <strong>{company.name}</strong> is
            pleased to confirm your employment as a permanent full-time employee effective{' '}
            <strong>{formatIndianDate(emp.confirmationDate)}</strong>.
          </p>
          <p>
            Your performance, technical ownership, and remote collaboration as a <strong>{emp.designation}</strong> have
            been appreciated by the team. All other terms of your Appointment Letter remain unchanged, and you are now
            eligible for {company.annualLeaves} annual paid leaves and a standard {company.noticeDays}-day notice period.
          </p>
          <p>We congratulate you on your confirmation and wish you continued success with {company.name}.</p>
        </>
      );

    case 'payslip':
      return (
        <>
          <h2 className="hr-doc-title">SALARY SLIP — {emp.payslipMonth.toUpperCase()}</h2>
          <table className="hr-table hr-meta-table">
            <tbody>
              <tr>
                <td><strong>Employee Name:</strong> {emp.name}</td>
                <td><strong>Employee ID:</strong> {emp.empId}</td>
              </tr>
              <tr>
                <td><strong>Designation:</strong> {emp.designation}</td>
                <td><strong>Department:</strong> {emp.department}</td>
              </tr>
              <tr>
                <td><strong>Date of Joining:</strong> {formatIndianDate(emp.joiningDate)}</td>
                <td><strong>Paid Days:</strong> {emp.paidDays} / 30</td>
              </tr>
              <tr>
                <td><strong>Bank & A/C:</strong> {emp.bankName} (••••{emp.accountLast4})</td>
                <td><strong>PAN:</strong> {emp.panNumber}</td>
              </tr>
            </tbody>
          </table>

          <table className="hr-table">
            <thead>
              <tr>
                <th>Earnings</th><th className="num">Amount (INR)</th>
                <th>Deductions</th><th className="num">Amount (INR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Basic Salary</td><td className="num">{formatINR(salary.basic)}</td>
                <td>Professional Tax</td><td className="num">{formatINR(salary.professionalTax)}</td>
              </tr>
              <tr>
                <td>House Rent Allowance (HRA)</td><td className="num">{formatINR(salary.hra)}</td>
                <td>TDS / Income Tax</td><td className="num">{formatINR(salary.tds)}</td>
              </tr>
              <tr>
                <td>Conveyance & WFH Allowance</td><td className="num">{formatINR(salary.conveyance)}</td>
                <td>Other Deductions</td><td className="num">{formatINR(0)}</td>
              </tr>
              <tr>
                <td>Special Allowance</td><td className="num">{formatINR(salary.special)}</td>
                <td></td><td className="num"></td>
              </tr>
              <tr className="total">
                <td>Total Earnings (Gross)</td><td className="num">{formatINR(salary.gross)}</td>
                <td>Total Deductions</td><td className="num">{formatINR(salary.totalDeductions)}</td>
              </tr>
            </tbody>
          </table>
          <div className="hr-netpay-box">
            <strong>Net Salary Payable:</strong> <span>{formatINR(salary.netPay)}</span>
          </div>
          <p className="hr-muted-note">
            Note: Work Mode — {company.workMode}. This payslip is officially issued by {company.name}.
          </p>
        </>
      );

    case 'increment':
      return (
        <>
          <h2 className="hr-doc-title">APPRAISAL & SALARY INCREMENT LETTER</h2>
          <p>
            <strong>To:</strong> {emp.name} (Employee ID: {emp.empId})<br />
            <strong>Designation:</strong> {emp.designation}
          </p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            In recognition of your consistent performance, technical contributions, and dedication over the past year at{' '}
            <strong>{company.name}</strong>, we are pleased to revise your compensation by{' '}
            <strong>{emp.incrementPercent}%</strong> effective from <strong>{formatIndianDate(emp.incrementDate)}</strong>.
          </p>
          <table className="hr-table">
            <thead>
              <tr><th>Compensation Metric</th><th className="num">Previous</th><th className="num">Revised</th></tr>
            </thead>
            <tbody>
              <tr><td>Monthly Gross Salary</td><td className="num">{formatINR(salary.gross)}</td><td className="num">{formatINR(newSalary.gross)}</td></tr>
              <tr className="total"><td>Annual CTC</td><td className="num">{formatINR(salary.annualCtc)}</td><td className="num">{formatINR(newSalary.annualCtc)}</td></tr>
            </tbody>
          </table>
          <p>
            All other terms and conditions of your employment remain unchanged. We thank you for your valuable
            contributions and look forward to achieving greater milestones together.
          </p>
        </>
      );

    case 'bonafide':
      return (
        <>
          <h2 className="hr-doc-title">BONAFIDE & EMPLOYMENT VERIFICATION CERTIFICATE</h2>
          <p className="hr-center-sub"><strong>TO WHOMSOEVER IT MAY CONCERN</strong></p>
          <p>
            This is to certify that <strong>{emp.name}</strong>, S/o {emp.fatherName}, holding Employee ID{' '}
            <strong>{emp.empId}</strong>, is a bonafide full-time employee of <strong>{company.name}</strong> since{' '}
            <strong>{formatIndianDate(emp.joiningDate)}</strong>.
          </p>
          <p>
            He is currently designated as <strong>{emp.designation}</strong> in the <strong>{emp.department}</strong>{' '}
            department, working in <strong>{company.workMode}</strong> mode, drawing a gross monthly salary of{' '}
            <strong>{formatINR(salary.gross)}</strong> ({formatINR(salary.annualCtc)} per annum).
          </p>
          <p>
            As per our official records, his residential address is <strong>{emp.address}</strong>. This certificate is
            issued upon the employee’s request for banking, address verification, or official documentation purposes.
          </p>
        </>
      );

    case 'warning':
      return (
        <>
          <h2 className="hr-doc-title">FORMAL WARNING / SHOW CAUSE NOTICE</h2>
          <p>
            <strong>To:</strong> {emp.name} (Employee ID: {emp.empId})<br />
            <strong>Designation:</strong> {emp.designation}
          </p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            This is a formal notice regarding repeated non-adherence to project delivery timelines and daily standup
            reporting protocols during your <strong>{company.workMode}</strong> engagement. Despite prior verbal
            reminders, the expected improvement has not been observed.
          </p>
          <p>
            You are hereby advised to submit a written explanation within <strong>48 hours</strong> and ensure strict
            compliance with {company.name}’s attendance, communication, and delivery standards. Failure to improve may
            lead to further disciplinary action as per company policy.
          </p>
        </>
      );

    case 'resignation':
      return (
        <>
          <h2 className="hr-doc-title">RESIGNATION ACCEPTANCE LETTER</h2>
          <p>
            <strong>To:</strong> {emp.name} (Employee ID: {emp.empId})<br />
            <strong>Designation:</strong> {emp.designation}
          </p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            This is to formally acknowledge and accept your resignation letter dated{' '}
            <strong>{formatIndianDate(emp.resignationDate)}</strong> from the position of{' '}
            <strong>{emp.designation}</strong> at <strong>{company.name}</strong>.
          </p>
          <p>
            In accordance with your {company.noticeDays}-day notice period, your{' '}
            <strong>Last Working Day (LWD)</strong> will be <strong>{formatIndianDate(emp.lastWorkingDate)}</strong>.
            During this notice period, please ensure complete knowledge transfer (KT), code handover, and closure of all
            assigned tasks.
          </p>
          <p>
            Your Relieving Letter, Experience Certificate, and Full & Final Settlement will be processed upon completion
            of the exit clearance formalities.
          </p>
        </>
      );

    case 'noc-clearance':
      return (
        <>
          <h2 className="hr-doc-title">NO DUES & EXIT CLEARANCE CERTIFICATE</h2>
          <p>
            <strong>Employee Name:</strong> {emp.name} | <strong>Employee ID:</strong> {emp.empId}<br />
            <strong>Designation:</strong> {emp.designation} | <strong>Last Working Day:</strong> {formatIndianDate(emp.lastWorkingDate)}
          </p>
          <p>This certifies that all departmental handovers and company assets have been cleared as detailed below:</p>
          <table className="hr-table">
            <thead>
              <tr><th>Department / Checkpoint</th><th>Clearance Status</th><th>Remarks</th></tr>
            </thead>
            <tbody>
              <tr><td>Engineering & Codebase Handover (Git / Docs)</td><td>Cleared</td><td>All repositories & KT completed</td></tr>
              <tr><td>IT & Access Revocation (Email / Cloud / VPN)</td><td>Cleared</td><td>Credentials deactivated</td></tr>
              <tr><td>Finance & Advances</td><td>Cleared</td><td>No pending loans or advances</td></tr>
              <tr><td>HR & Administration</td><td>Cleared</td><td>Exit formalities completed</td></tr>
            </tbody>
          </table>
          <p>No dues are pending from the employee towards {company.name} as of {formatIndianDate(emp.lastWorkingDate)}.</p>
        </>
      );

    case 'relieving':
      return (
        <>
          <h2 className="hr-doc-title">RELIEVING LETTER</h2>
          <p>
            <strong>To,</strong><br />
            <strong>{emp.name}</strong><br />
            Employee ID: {emp.empId}<br />
            Designation: {emp.designation}
          </p>
          <p>Dear <strong>{emp.name.split(' ')[0]}</strong>,</p>
          <p>
            This has reference to your resignation dated <strong>{formatIndianDate(emp.resignationDate)}</strong>. We
            hereby inform you that your resignation has been accepted and you are relieved from the services of{' '}
            <strong>{company.name}</strong> at the close of business hours on{' '}
            <strong>{formatIndianDate(emp.lastWorkingDate)}</strong>.
          </p>
          <p>
            We confirm that you have completed all handover formalities and there are no pending dues against you.
            Please note that you continue to remain bound by the confidentiality obligations under your signed NDA.
          </p>
          <p>We appreciate your contributions during your tenure and wish you all the best in your future endeavors.</p>
        </>
      );

    case 'experience':
      return (
        <>
          <h2 className="hr-doc-title">EXPERIENCE & SERVICE CERTIFICATE</h2>
          <p className="hr-center-sub"><strong>TO WHOMSOEVER IT MAY CONCERN</strong></p>
          <p>
            This is to certify that <strong>{emp.name}</strong> (Employee ID: <strong>{emp.empId}</strong>) was
            employed with <strong>{company.name}</strong> from <strong>{formatIndianDate(emp.joiningDate)}</strong> to{' '}
            <strong>{formatIndianDate(emp.lastWorkingDate)}</strong> (Tenure: <strong>{tenure}</strong>).
          </p>
          <p>
            At the time of his relieving, he held the designation of <strong>{emp.designation}</strong> in the{' '}
            <strong>{emp.department}</strong> department, working in <strong>{company.workMode}</strong> mode.
          </p>
          <p>
            During his tenure with us, {emp.name.split(' ')[0]} demonstrated strong full-stack engineering skills,
            ownership, and professionalism in building scalable web applications and delivering project milestones on time.
            His conduct and character were found to be exemplary.
          </p>
          <p>We wish him every success in his future career.</p>
        </>
      );

    case 'fnf': {
      const dailyRate = Math.round(salary.gross / 30);
      const earnedDays = 15;
      const earnedSalary = dailyRate * earnedDays;
      const leaveEncashment = dailyRate * (Number(emp.leaveEncashmentDays) || 0);
      const bonus = Number(emp.bonusAmount) || 0;
      const deductions = (Number(emp.deductionsAmount) || 0) + salary.professionalTax;
      const netSettlement = earnedSalary + leaveEncashment + bonus - deductions;

      return (
        <>
          <h2 className="hr-doc-title">FULL & FINAL (F&F) SETTLEMENT STATEMENT</h2>
          <table className="hr-table hr-meta-table">
            <tbody>
              <tr><td><strong>Employee Name:</strong> {emp.name}</td><td><strong>Employee ID:</strong> {emp.empId}</td></tr>
              <tr><td><strong>Designation:</strong> {emp.designation}</td><td><strong>Joining Date:</strong> {formatIndianDate(emp.joiningDate)}</td></tr>
              <tr><td><strong>Resignation Date:</strong> {formatIndianDate(emp.resignationDate)}</td><td><strong>Last Working Day:</strong> {formatIndianDate(emp.lastWorkingDate)}</td></tr>
            </tbody>
          </table>
          <table className="hr-table">
            <thead>
              <tr><th>Settlement Component</th><th className="num">Amount (INR)</th></tr>
            </thead>
            <tbody>
              <tr><td>Pro-rata Salary for Final Month ({earnedDays} Days @ {formatINR(dailyRate)}/day)</td><td className="num">{formatINR(earnedSalary)}</td></tr>
              <tr><td>Unavailed Leave Encashment ({emp.leaveEncashmentDays} Days)</td><td className="num">{formatINR(leaveEncashment)}</td></tr>
              <tr><td>Performance Bonus / Arrears</td><td className="num">{formatINR(bonus)}</td></tr>
              <tr><td>Less: Professional Tax & Recoveries</td><td className="num">- {formatINR(deductions)}</td></tr>
              <tr className="total"><td>Net Full & Final Payable</td><td className="num">{formatINR(netSettlement)}</td></tr>
            </tbody>
          </table>
          <p>
            The above net amount of <strong>{formatINR(netSettlement)}</strong> will be credited to your registered bank
            account ({emp.bankName} ••••{emp.accountLast4}) in full and final settlement of all claims.
          </p>
        </>
      );
    }

    default:
      return null;
  }
}

export default function HrPortal({ onLogout }) {
  const [selectedLetter, setSelectedLetter] = React.useState('offer');
  const [company, setCompany] = React.useState(DEFAULT_COMPANY);
  const [emp, setEmp] = React.useState(DEFAULT_EMPLOYEE);
  const [showStamp, setShowStamp] = React.useState(true);
  const [showSignature, setShowSignature] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState('preview');
  const [savedRecords, setSavedRecords] = React.useState(loadSavedRecords);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [saveNotice, setSaveNotice] = React.useState('');

  React.useEffect(() => {
    try {
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(savedRecords));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedRecords]);

  const meta = getLetterDateAndRef(selectedLetter, emp);
  const selectedItem = LETTER_GROUPS.flatMap((g) => g.items).find((i) => i.id === selectedLetter);
  const isInternLetter = selectedLetter === 'intern-offer' || selectedLetter === 'intern-certificate';

  const updateEmp = (field, value) => setEmp((prev) => ({ ...prev, [field]: value }));
  const updateCompany = (field, value) => setCompany((prev) => ({ ...prev, [field]: value }));

  function handleSaveRecord() {
    const newRecord = {
      id: `rec-${Date.now()}`,
      letterId: selectedLetter,
      letterTitle: selectedItem?.title || selectedLetter,
      refNo: meta.ref,
      createdAt: new Date().toISOString().slice(0, 10),
      employee: { ...emp },
    };
    setSavedRecords((prev) => [newRecord, ...prev]);
    setSaveNotice(`Saved "${newRecord.letterTitle}" for ${emp.name}`);
    window.setTimeout(() => setSaveNotice(''), 3000);
  }

  function handleLoadRecord(record) {
    setEmp({ ...DEFAULT_EMPLOYEE, ...record.employee });
    setSelectedLetter(record.letterId);
    setActiveTab('preview');
  }

  function handleDeleteRecord(id) {
    setSavedRecords((prev) => prev.filter((r) => r.id !== id));
  }

  const filteredRecords = savedRecords.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.employee.name.toLowerCase().includes(q) ||
      r.letterTitle.toLowerCase().includes(q) ||
      r.refNo.toLowerCase().includes(q) ||
      r.employee.designation.toLowerCase().includes(q)
    );
  });

  const uniquePeopleCount = new Set(savedRecords.map((r) => r.employee.name.trim().toLowerCase())).size;
  const offerCount = savedRecords.filter((r) => r.letterId === 'offer' || r.letterId === 'intern-offer').length;

  return (
    <div className="hr-portal">
      <aside className="hr-sidebar no-print">
        <div className="hr-sidebar__top">
          <div>
            <span className="hr-badge">ADMIN HR SUITE</span>
            <h1>SVM Letter Generator</h1>
          </div>
          <div className="hr-top-actions">
            <a
              className="hr-back-link"
              href="/"
              onClick={(e) => {
                if (window.location.pathname === '/admin') return;
                e.preventDefault();
                window.location.hash = '#home';
              }}
            >
              Website
            </a>
            {onLogout && (
              <button type="button" className="hr-logout-btn" onClick={onLogout}>
                Logout
              </button>
            )}
          </div>
        </div>

        <div className="hr-section">
          <h3>Select Letter / Certificate</h3>
          {LETTER_GROUPS.map((group) => (
            <div className="hr-group" key={group.group}>
              <div className="hr-group__title">{group.group}</div>
              <div className="hr-group__list">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`hr-letter-btn${selectedLetter === item.id ? ' active' : ''}`}
                    onClick={() => {
                      setSelectedLetter(item.id);
                      setActiveTab('preview');
                    }}
                  >
                    <span>{item.title}</span>
                    <small>{item.code}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hr-section">
          <h3>{isInternLetter ? 'Intern Details' : 'Employee Details'}</h3>
          <div className="hr-form-grid">
            <label>Full Name<input value={emp.name} onChange={(e) => updateEmp('name', e.target.value)} /></label>
            <label>ID / Code<input value={emp.empId} onChange={(e) => updateEmp('empId', e.target.value)} /></label>
            <label>Father’s Name<input value={emp.fatherName} onChange={(e) => updateEmp('fatherName', e.target.value)} /></label>
            <label>Role / Domain<input value={emp.designation} onChange={(e) => updateEmp('designation', e.target.value)} /></label>
            <label>Department<input value={emp.department} onChange={(e) => updateEmp('department', e.target.value)} /></label>

            {isInternLetter ? (
              <>
                <label>Duration<input value={emp.internshipDuration} onChange={(e) => updateEmp('internshipDuration', e.target.value)} /></label>
                <label>Stipend / Month (₹)<input type="number" value={emp.stipend} onChange={(e) => updateEmp('stipend', Number(e.target.value))} /></label>
                <label>Mentor Name<input value={emp.mentorName} onChange={(e) => updateEmp('mentorName', e.target.value)} /></label>
                <label>Intern Start<input type="date" value={emp.internStartDate} onChange={(e) => updateEmp('internStartDate', e.target.value)} /></label>
                <label>Intern End<input type="date" value={emp.internEndDate} onChange={(e) => updateEmp('internEndDate', e.target.value)} /></label>
                <label className="full">Project Title<input value={emp.projectTitle} onChange={(e) => updateEmp('projectTitle', e.target.value)} /></label>
              </>
            ) : (
              <>
                <label>Monthly Gross (₹)<input type="number" value={emp.monthlyGross} onChange={(e) => updateEmp('monthlyGross', Number(e.target.value))} /></label>
                <label>Joining Date<input type="date" value={emp.joiningDate} onChange={(e) => updateEmp('joiningDate', e.target.value)} /></label>
                <label>Last Working Day<input type="date" value={emp.lastWorkingDate} onChange={(e) => updateEmp('lastWorkingDate', e.target.value)} /></label>
                <label>Increment %<input type="number" value={emp.incrementPercent} onChange={(e) => updateEmp('incrementPercent', Number(e.target.value))} /></label>
                <label>Payslip Month<input value={emp.payslipMonth} onChange={(e) => updateEmp('payslipMonth', e.target.value)} /></label>
              </>
            )}

            <label className="full">Address<input value={emp.address} onChange={(e) => updateEmp('address', e.target.value)} /></label>
          </div>
        </div>

        <div className="hr-section">
          <h3>Company & Signatory</h3>
          <div className="hr-form-grid">
            <label>Signatory Name<input value={company.signatoryName} onChange={(e) => updateCompany('signatoryName', e.target.value)} /></label>
            <label>Signatory Title<input value={company.signatoryTitle} onChange={(e) => updateCompany('signatoryTitle', e.target.value)} /></label>
            <label>HR / Info Email<input value={company.email} onChange={(e) => updateCompany('email', e.target.value)} /></label>
            <label>Work Mode<input value={company.workMode} onChange={(e) => updateCompany('workMode', e.target.value)} /></label>
            <label className="full">Office Address<input value={company.address} onChange={(e) => updateCompany('address', e.target.value)} /></label>
          </div>
          <div className="hr-toggles">
            <label><input type="checkbox" checked={showSignature} onChange={(e) => setShowSignature(e.target.checked)} /> Show Signature</label>
            <label><input type="checkbox" checked={showStamp} onChange={(e) => setShowStamp(e.target.checked)} /> Show Company Stamp</label>
          </div>
        </div>

        <div className="hr-sidebar-actions">
          <button className="hr-save-btn" type="button" onClick={handleSaveRecord}>
            Save & Add to List
          </button>
          <button className="hr-print-btn" type="button" onClick={() => window.print()}>
            Print / Download PDF
          </button>
        </div>
        {saveNotice && <div className="hr-save-toast">{saveNotice}</div>}
      </aside>

      <main className="hr-preview-pane">
        <div className="hr-toolbar no-print">
          <div className="hr-tabs">
            <button
              type="button"
              className={`hr-tab-btn${activeTab === 'preview' ? ' active' : ''}`}
              onClick={() => setActiveTab('preview')}
            >
              Document Preview
            </button>
            <button
              type="button"
              className={`hr-tab-btn${activeTab === 'records' ? ' active' : ''}`}
              onClick={() => setActiveTab('records')}
            >
              Saved Records ({savedRecords.length})
            </button>
          </div>
          <div className="hr-toolbar-actions">
            <button className="hr-save-btn hr-save-btn--inline" type="button" onClick={handleSaveRecord}>
              + Save Record
            </button>
            <button className="hr-print-btn hr-print-btn--inline" type="button" onClick={() => window.print()}>
              Print / Download PDF
            </button>
          </div>
        </div>

        {activeTab === 'records' ? (
          <section className="hr-records-panel no-print">
            <div className="hr-stats-row">
              <div className="hr-stat-card">
                <span>Total Saved Letters</span>
                <strong>{savedRecords.length}</strong>
              </div>
              <div className="hr-stat-card">
                <span>People / Employees</span>
                <strong>{uniquePeopleCount}</strong>
              </div>
              <div className="hr-stat-card">
                <span>Offer Letters Issued</span>
                <strong>{offerCount}</strong>
              </div>
            </div>

            <div className="hr-records-header">
              <h2>Saved Employee & Intern Letters</h2>
              <input
                type="search"
                className="hr-search-input"
                placeholder="Search by name, role, ref no..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filteredRecords.length === 0 ? (
              <p className="hr-empty-records">No matching records found. Fill details on the left and click “Save & Add to List”.</p>
            ) : (
              <div className="hr-records-table-wrap">
                <table className="hr-records-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Role</th>
                      <th>Document Type</th>
                      <th>Ref No</th>
                      <th>Saved Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((rec) => (
                      <tr key={rec.id}>
                        <td><strong>{rec.employee.name}</strong><br /><small>{rec.employee.empId}</small></td>
                        <td>{rec.employee.designation}</td>
                        <td><span className="hr-pill">{rec.letterTitle}</span></td>
                        <td>{rec.refNo}</td>
                        <td>{formatIndianDate(rec.createdAt)}</td>
                        <td className="hr-row-actions">
                          <button type="button" className="hr-action-open" onClick={() => handleLoadRecord(rec)}>
                            Open / PDF
                          </button>
                          <button type="button" className="hr-action-del" onClick={() => handleDeleteRecord(rec.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ) : selectedLetter === 'intern-certificate' ? (
          <article className="hr-sheet hr-certificate">
            <div className="hr-cert-border">
              <div className="hr-cert-inner">
                <div className="hr-cert-header">
                  <img src="/svm-it-solutions-logo.png" alt={company.name} />
                  <div>
                    <strong>{company.name.toUpperCase()}</strong>
                    <span>{company.address}</span>
                  </div>
                </div>

                <div className="hr-cert-ref">
                  <span>Ref: {meta.ref}</span>
                  <span>Date: {formatIndianDate(meta.date)}</span>
                </div>

                <div className="hr-cert-ribbon">CERTIFICATE OF INTERNSHIP</div>
                <p className="hr-cert-lead">THIS IS PROUDLY PRESENTED TO</p>

                <h2 className="hr-cert-name">{emp.name}</h2>
                <div className="hr-cert-rule" />

                <p className="hr-cert-body">
                  In recognition of the successful completion of a <strong>{emp.internshipDuration}</strong>{' '}
                  <strong>{company.workMode}</strong> internship as a <strong>{emp.designation} Intern</strong> in the{' '}
                  <strong>{emp.department}</strong> department from <strong>{formatIndianDate(emp.internStartDate)}</strong>{' '}
                  to <strong>{formatIndianDate(emp.internEndDate)}</strong>.
                </p>

                <p className="hr-cert-body">
                  During this tenure, {emp.name.split(' ')[0]} contributed to the project{' '}
                  <strong>“{emp.projectTitle}”</strong> under the mentorship of <strong>{emp.mentorName}</strong>,
                  demonstrating strong technical capability, problem-solving skills, and professional conduct.
                </p>

                <footer className="hr-cert-signoff">
                  <div className="hr-signoff__left">
                    {showSignature && <CursiveSignature name={company.signatoryName} />}
                    <div className="hr-signoff__name">{company.signatoryName}</div>
                    <div className="hr-signoff__title">{company.signatoryTitle}</div>
                    <div className="hr-signoff__title">{company.name}</div>
                  </div>

                  {showStamp && (
                    <div className="hr-signoff__stamp">
                      <CompanyStamp companyName={company.name} />
                    </div>
                  )}

                  <div className="hr-cert-verify">
                    <div><strong>Verify At:</strong> {company.email}</div>
                    <div><strong>Phone:</strong> {company.phone}</div>
                  </div>
                </footer>
              </div>
            </div>
          </article>
        ) : (
          <article className="hr-sheet">
            <header className="hr-letterhead">
              <div className="hr-letterhead__brand">
                <img src="/svm-it-solutions-logo.png" alt={company.name} />
                <div>
                  <strong>{company.name.toUpperCase()}</strong>
                  <span>{company.tagline}</span>
                </div>
              </div>
              <div className="hr-letterhead__contact">
                <div>{company.address}</div>
                <div>Email: {company.email} | Phone: {company.phone}</div>
                <div>Work Mode: {company.workMode}</div>
              </div>
            </header>

            <div className="hr-ref-row">
              <span><strong>Ref No:</strong> {meta.ref}</span>
              <span><strong>Date:</strong> {formatIndianDate(meta.date)}</span>
            </div>

            <div className="hr-letter-content">
              <LetterBody letterId={selectedLetter} company={company} emp={emp} />
            </div>

            <footer className="hr-signoff">
              <div className="hr-signoff__left">
                <p className="hr-signoff__for">For <strong>{company.name}</strong></p>
                {showSignature && <CursiveSignature name={company.signatoryName} />}
                <div className="hr-signoff__name">{company.signatoryName}</div>
                <div className="hr-signoff__title">{company.signatoryTitle}</div>
              </div>

              {showStamp && (
                <div className="hr-signoff__stamp">
                  <CompanyStamp companyName={company.name} />
                </div>
              )}

              {(selectedLetter === 'offer' || selectedLetter === 'appointment' || selectedLetter === 'nda' || selectedLetter === 'intern-offer') && (
                <div className="hr-signoff__ack">
                  <div className="hr-ack-line" />
                  <div><strong>{isInternLetter ? 'Intern Acceptance' : 'Employee Acceptance'}</strong></div>
                  <div>{emp.name} ({emp.empId})</div>
                  <div>Date: _______________</div>
                </div>
              )}
            </footer>

            <div className="hr-sheet-footer">
              <span>{company.name} • {company.address}</span>
              <span>{company.email} • {company.phone}</span>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
