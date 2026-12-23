import React, { useState, useEffect } from 'react';
import {
  getTravelRequests,
  createTravelRequest,
  updateRequestStatus,
  submitExpenseClaim,
  updateFinanceStatus
} from './services/api';
import './App.css';

const PaperclipIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: '-2px', marginRight: '4px' }}>
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
);

function App() {
  const [role, setRole] = useState('EMPLOYEE'); // EMPLOYEE, MANAGER, ADMIN
  const [requests, setRequests] = useState([]);

  // Form State for Employee
  const [form, setForm] = useState({
    employeeName: '',
    destination: '',
    purpose: '',
    startDate: '',
    endDate: '',
    estimatedBudget: ''
  });

  // Expense upload modal state
  const [expenseModalId, setExpenseModalId] = useState(null);
  const [actualExpenseInput, setActualExpenseInput] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [employeeCommentsInput, setEmployeeCommentsInput] = useState('');

  // Manager comments state
  const [commentInput, setCommentInput] = useState({});

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const data = await getTravelRequests();
      setRequests(data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createTravelRequest({
        ...form,
        estimatedBudget: parseFloat(form.estimatedBudget)
      });
      setForm({ employeeName: '', destination: '', purpose: '', startDate: '', endDate: '', estimatedBudget: '' });
      loadRequests();
      alert('Travel request submitted successfully!');
    } catch (error) {
      console.error("Error submitting request", error);
    }
  };

  const handleManagerAction = async (id, status) => {
    try {
      const comment = commentInput[id] || '';
      await updateRequestStatus(id, status, comment);
      loadRequests();
    } catch (error) {
      console.error("Error updating request status", error);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFiles(e.target.files); // Store raw FileList objects for FormData upload
  };

  const handleExpenseSubmit = async (id) => {
    try {
      await submitExpenseClaim(id, parseFloat(actualExpenseInput), selectedFiles, employeeCommentsInput);
      setExpenseModalId(null);
      setActualExpenseInput('');
      setSelectedFiles([]);
      setEmployeeCommentsInput('');
      loadRequests();
      alert('Expense claim and bills uploaded successfully!');
    } catch (error) {
      console.error("Error uploading expense", error);
    }
  };

  const handleFinanceUpdate = async (id, expenseStatus, reimbursementStatus) => {
    try {
      await updateFinanceStatus(id, expenseStatus, reimbursementStatus);
      loadRequests();
    } catch (error) {
      console.error("Error updating finance status", error);
    }
  };

  const safeLower = (val) => (val ? val.toLowerCase() : 'pending');

  const totalBudget = requests.reduce((acc, curr) => acc + (curr.estimatedBudget || 0), 0);
  const totalActual = requests.reduce((acc, curr) => acc + (curr.actualExpense || 0), 0);

  // Helper to render comma-separated filenames as standalone viewable links
  const renderReceiptLinks = (receiptsStr) => {
    if (!receiptsStr || receiptsStr === 'No files attached') return <span className="text-muted">{receiptsStr}</span>;
    const files = receiptsStr.split(',').map(f => f.trim());
    return files.map((fileName, idx) => {
      const fileUrl = `http://localhost:8080/uploads/${encodeURIComponent(fileName)}`;
      return (
        <span key={idx} className="receipt-link">
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation(); // Prevents React Router / SPA from trapping the click
            }}
          >
            <PaperclipIcon />{fileName}
          </a>
          {idx < files.length - 1 ? ', ' : ''}
        </span>
      );
    });
  };

  const roleTitles = {
    EMPLOYEE: 'Employee Portal',
    MANAGER: 'Manager Approval',
    ADMIN: 'Finance & Reimbursement'
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </div>
            <div>
              <h1>Corporate Travel & Expense Management</h1>
              <p>Request &rarr; Approval &rarr; Trip &rarr; Expense Claim &rarr; Reimbursement</p>
            </div>
          </div>

          <nav className="role-switcher" aria-label="Role switcher">
            <button
              className={role === 'EMPLOYEE' ? 'active-role' : ''}
              onClick={() => setRole('EMPLOYEE')}
            >
              Employee
            </button>
            <button
              className={role === 'MANAGER' ? 'active-role' : ''}
              onClick={() => setRole('MANAGER')}
            >
              Manager
            </button>
            <button
              className={role === 'ADMIN' ? 'active-role' : ''}
              onClick={() => setRole('ADMIN')}
            >
              Finance
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        <div className="page-heading">
          <h2>{roleTitles[role]}</h2>
        </div>

        {/* 1. EMPLOYEE WORKFLOW */}
        {role === 'EMPLOYEE' && (
          <div className="grid">
            <section className="card">
              <h3>New Travel Request</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Employee Name</label>
                  <input type="text" placeholder="e.g., Rahul Sharma" value={form.employeeName} onChange={e => setForm({ ...form, employeeName: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Destination</label>
                  <input type="text" placeholder="e.g., Bangalore to Hyderabad" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Purpose of Travel</label>
                  <input type="text" placeholder="e.g., Client Quarterly Meeting" value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Start Date</label>
                    <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Estimated Travel Budget (₹)</label>
                  <input type="number" placeholder="20000" value={form.estimatedBudget} onChange={e => setForm({ ...form, estimatedBudget: e.target.value })} required />
                </div>
                <button type="submit" className="btn-primary">Submit Travel Request</button>
              </form>
            </section>

            <section className="card">
              <h3>My Travel Requests & Expense Tracking</h3>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Destination</th>
                      <th>Dates</th>
                      <th>Budget</th>
                      <th>Request Status</th>
                      <th>Manager Comments</th>
                      <th>Expense Claims & Bills</th>
                      <th>Reimbursement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map(req => (
                      <tr key={req.id}>
                        <td>
                          <div className="cell-strong">{req.destination}</div>
                          <div className="cell-sub">{req.purpose}</div>
                        </td>
                        <td>{req.startDate} to {req.endDate}</td>
                        <td>₹{req.estimatedBudget}</td>
                        <td><span className={`badge ${safeLower(req.status)}`}>{req.status || 'PENDING'}</span></td>
                        <td>{req.managerComments || '-'}</td>
                        <td>
                          {req.actualExpense ? (
                            <div>
                              <div className="cell-strong">₹{req.actualExpense} <span className={`badge ${safeLower(req.expenseStatus)}`}>{req.expenseStatus}</span></div>
                              <div className="cell-sub">{renderReceiptLinks(req.uploadedReceipts)}</div>
                              {req.employeeExpenseComments && <div className="cell-note">Note: "{req.employeeExpenseComments}"</div>}
                            </div>
                          ) : req.status === 'APPROVED' ? (
                            <button className="btn-secondary" onClick={() => setExpenseModalId(req.id)}>Upload Bills & Notes</button>
                          ) : (
                            <span className="text-muted">Awaiting Approval</span>
                          )}
                        </td>
                        <td><span className={`badge ${safeLower(req.reimbursementStatus)}`}>{req.reimbursementStatus || 'PENDING'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Expense & Multi-Bill Upload Modal */}
              {expenseModalId && (
                <div className="modal">
                  <div className="modal-content">
                    <h3>Upload Expense Bills & Details</h3>

                    <div className="form-group">
                      <label>Total Actual Expense (₹)</label>
                      <input type="number" placeholder="e.g. 17500" value={actualExpenseInput} onChange={e => setActualExpenseInput(e.target.value)} />
                    </div>

                    <div className="form-group">
                      <label>Upload Bill Images (Flight, Hotel, Taxi receipts — multiple allowed)</label>
                      <input type="file" multiple accept="image/*,.pdf" onChange={handleFileChange} />
                      {selectedFiles.length > 0 && <small className="file-count">{selectedFiles.length} file(s) selected</small>}
                    </div>

                    <div className="form-group">
                      <label>Comments / Notes for Finance Team</label>
                      <textarea
                        placeholder="Add trip details or note regarding receipts..."
                        rows="3"
                        value={employeeCommentsInput}
                        onChange={e => setEmployeeCommentsInput(e.target.value)}
                      />
                    </div>

                    <div className="modal-actions">
                      <button className="btn-ghost" onClick={() => setExpenseModalId(null)}>Cancel</button>
                      <button className="btn-primary btn-inline" onClick={() => handleExpenseSubmit(expenseModalId)}>Submit Claim</button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {/* 2. MANAGER WORKFLOW */}
        {role === 'MANAGER' && (
          <section className="card">
            <h3>Manager Approval Dashboard</h3>
            <p className="card-subtitle">Review team travel requests, examine estimates, and make approval decisions.</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Destination & Purpose</th>
                    <th>Dates</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th>Manager Comments</th>
                    <th>Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(req => (
                    <tr key={req.id}>
                      <td><span className="cell-strong">{req.employeeName}</span></td>
                      <td>
                        <div className="cell-strong">{req.destination}</div>
                        <div className="cell-sub">{req.purpose}</div>
                      </td>
                      <td>{req.startDate} to {req.endDate}</td>
                      <td>₹{req.estimatedBudget}</td>
                      <td><span className={`badge ${safeLower(req.status)}`}>{req.status || 'PENDING'}</span></td>
                      <td>
                        <input
                          type="text"
                          className="comment-input"
                          placeholder="Add comment..."
                          defaultValue={req.managerComments || ''}
                          onChange={e => setCommentInput({ ...commentInput, [req.id]: e.target.value })}
                        />
                      </td>
                      <td>
                        {req.status === 'PENDING' ? (
                          <div className="action-group">
                            <button className="btn-approve" onClick={() => handleManagerAction(req.id, 'APPROVED')}>Approve</button>
                            <button className="btn-reject" onClick={() => handleManagerAction(req.id, 'REJECTED')}>Reject</button>
                          </div>
                        ) : (
                          <span className="text-muted">Decided</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 3. ADMIN / FINANCE WORKFLOW */}
        {role === 'ADMIN' && (
          <section className="card">
            <h3>Finance & Reimbursement Dashboard</h3>
            <div className="stats-row">
              <div className="stat-card">
                <span className="stat-label">Total Estimated Budgets</span>
                <span className="stat-value">₹{totalBudget.toLocaleString('en-IN')}</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">Total Verified Expenses</span>
                <span className="stat-value">₹{totalActual.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Destination</th>
                    <th>Actual Bills & Notes</th>
                    <th>Expense Verification</th>
                    <th>Reimbursement</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map(req => (
                    <tr key={req.id}>
                      <td><span className="cell-strong">{req.employeeName}</span></td>
                      <td>{req.destination}</td>
                      <td>
                        {req.actualExpense ? (
                          <div>
                            <div className="cell-strong">₹{req.actualExpense}</div>
                            <div className="cell-sub">{renderReceiptLinks(req.uploadedReceipts)}</div>
                            <div className="cell-note">"{req.employeeExpenseComments || 'No notes'}"</div>
                          </div>
                        ) : <span className="text-muted">Not Uploaded</span>}
                      </td>
                      <td><span className={`badge ${safeLower(req.expenseStatus)}`}>{req.expenseStatus || 'PENDING'}</span></td>
                      <td><span className={`badge ${safeLower(req.reimbursementStatus)}`}>{req.reimbursementStatus || 'PENDING'}</span></td>
                      <td>
                        {req.actualExpense && (
                          <div className="action-group">
                            <button className="btn-approve" onClick={() => handleFinanceUpdate(req.id, 'VERIFIED', 'PROCESSING')}>Verify & Process</button>
                            <button className="btn-primary btn-sm" onClick={() => handleFinanceUpdate(req.id, 'VERIFIED', 'PAID')}>Mark Paid</button>
                            <button className="btn-reject" onClick={() => handleFinanceUpdate(req.id, 'REJECTED', 'PENDING')}>Reject</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
