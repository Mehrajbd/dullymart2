'use client';

import { useState, useMemo } from 'react';
import styles from './SalaryManagement.module.css';

const INITIAL_STAFF_PAYROLL = [
  { id: 'ST-101', name: 'Rahim Chowdhury', role: 'Warehouse & Inventory Lead', baseSalary: 35000, bonus: 5000, deductions: 0, status: 'Paid', paymentDate: '05 Aug 2026', method: 'Bank Transfer' },
  { id: 'ST-102', name: 'Tanjila Islam', role: 'Senior Customer Support Specialist', baseSalary: 28000, bonus: 3000, deductions: 0, status: 'Paid', paymentDate: '05 Aug 2026', method: 'bKash Wallet' },
  { id: 'ST-103', name: 'Tanvir Hasan', role: 'E-commerce Logistics Manager', baseSalary: 32000, bonus: 4000, deductions: 0, status: 'Pending', paymentDate: '-', method: 'Nagad' },
  { id: 'ST-104', name: 'Farhana Akhtar', role: 'Digital Marketing & Ads Lead', baseSalary: 30000, bonus: 2500, deductions: 0, status: 'Pending', paymentDate: '-', method: 'Bank Transfer' },
  { id: 'ST-105', name: 'Kamrul Ahsan', role: 'Order Packing Specialist', baseSalary: 22000, bonus: 2000, deductions: 0, status: 'Paid', paymentDate: '06 Aug 2026', method: 'Cash' },
  { id: 'ST-106', name: 'Nusrat Jahan', role: 'UI/UX & Store Developer', baseSalary: 40000, bonus: 5000, deductions: 0, status: 'Pending', paymentDate: '-', method: 'Bank Transfer' },
];

export default function SalaryManagement() {
  const [payroll, setPayroll] = useState(INITIAL_STAFF_PAYROLL);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPayslipModalOpen, setIsPayslipModalOpen] = useState(false);
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState(false);

  // Form states
  const [paymentMethod, setPaymentMethod] = useState('bKash Wallet');
  const [editBase, setEditBase] = useState('');
  const [editBonus, setEditBonus] = useState('');
  const [editRole, setEditRole] = useState('');

  // New staff form state
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  const [newStaffBase, setNewStaffBase] = useState('');
  const [newStaffBonus, setNewStaffBonus] = useState('');
  const [newStaffMethod, setNewStaffMethod] = useState('bKash Wallet');

  // Overview Stats
  const stats = useMemo(() => {
    const totalPayroll = payroll.reduce((acc, s) => acc + (s.baseSalary + s.bonus - s.deductions), 0);
    const paidAmount = payroll.filter(s => s.status === 'Paid').reduce((acc, s) => acc + (s.baseSalary + s.bonus - s.deductions), 0);
    const pendingAmount = totalPayroll - paidAmount;
    const staffCount = payroll.length;
    return { totalPayroll, paidAmount, pendingAmount, staffCount };
  }, [payroll]);

  // Handlers
  const handleOpenPayModal = (staff) => {
    setSelectedStaff(staff);
    setPaymentMethod(staff.method || 'bKash Wallet');
    setIsPayModalOpen(true);
  };

  const handleConfirmDisburse = () => {
    if (!selectedStaff) return;
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    setPayroll(prev => prev.map(s => {
      if (s.id === selectedStaff.id) {
        return { ...s, status: 'Paid', paymentDate: today, method: paymentMethod };
      }
      return s;
    }));
    setIsPayModalOpen(false);
  };

  const handleOpenEditModal = (staff) => {
    setSelectedStaff(staff);
    setEditRole(staff.role);
    setEditBase(staff.baseSalary);
    setEditBonus(staff.bonus);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedStaff) return;
    setPayroll(prev => prev.map(s => {
      if (s.id === selectedStaff.id) {
        return {
          ...s,
          role: editRole,
          baseSalary: Number(editBase),
          bonus: Number(editBonus)
        };
      }
      return s;
    }));
    setIsEditModalOpen(false);
  };

  const handleOpenPayslip = (staff) => {
    setSelectedStaff(staff);
    setIsPayslipModalOpen(true);
  };

  const handleAddStaffSubmit = (e) => {
    e.preventDefault();
    if (!newStaffName || !newStaffBase) return;
    const newId = `ST-${101 + payroll.length}`;
    const newEntry = {
      id: newId,
      name: newStaffName,
      role: newStaffRole || 'General Staff',
      baseSalary: Number(newStaffBase),
      bonus: Number(newStaffBonus || 0),
      deductions: 0,
      status: 'Pending',
      paymentDate: '-',
      method: newStaffMethod
    };
    setPayroll(prev => [...prev, newEntry]);
    setNewStaffName('');
    setNewStaffRole('');
    setNewStaffBase('');
    setNewStaffBonus('');
    setIsAddStaffModalOpen(false);
  };

  return (
    <div className={styles.salaryContainer}>
      {/* Top Overview Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h4>Total Monthly Payroll</h4>
          <p className={styles.statValue}>{stats.totalPayroll.toLocaleString()} ৳</p>
          <span className={styles.statSubtext}>{stats.staffCount} Active Staff Members</span>
        </div>
        <div className={styles.statCard}>
          <h4>Salaries Paid This Month</h4>
          <p className={styles.statValue}>{stats.paidAmount.toLocaleString()} ৳</p>
          <span className={styles.statSubtext}>✓ Completed Disbursals</span>
        </div>
        <div className={styles.statCard}>
          <h4>Pending Disbursals</h4>
          <p className={styles.statValue}>{stats.pendingAmount.toLocaleString()} ৳</p>
          <span className={`${styles.statSubtext} ${styles.statSubtextPending}`}>⏳ Awaiting Disbursal</span>
        </div>
      </div>

      {/* Header Action Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleBox}>
          <h3>Staff Payroll & Salary Roster</h3>
          <p>Owner Control Panel • Manage Staff Salaries, Performance Bonuses & Disbursals</p>
        </div>
        <div className={styles.actionBtns}>
          <button className={styles.addBtn} onClick={() => setIsAddStaffModalOpen(true)}>
            + Add Staff Member
          </button>
        </div>
      </div>

      {/* Staff Salary Table */}
      <div className={styles.tableCard}>
        <table className={styles.salaryTable}>
          <thead>
            <tr>
              <th>Staff Details</th>
              <th>Department / Role</th>
              <th>Base Salary</th>
              <th>Bonus</th>
              <th>Net Payable</th>
              <th>Status</th>
              <th>Payment Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payroll.map((s) => {
              const netPayable = s.baseSalary + s.bonus - s.deductions;
              return (
                <tr key={s.id}>
                  <td>
                    <div className={styles.staffMeta}>
                      <span className={styles.staffName}>{s.name}</span>
                      <span className={styles.staffId}>{s.id}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.roleBadge}>{s.role}</span>
                  </td>
                  <td className={styles.amountText}>{s.baseSalary.toLocaleString()} ৳</td>
                  <td className={styles.amountText}>+{s.bonus.toLocaleString()} ৳</td>
                  <td className={styles.netPayable}>{netPayable.toLocaleString()} ৳</td>
                  <td>
                    {s.status === 'Paid' ? (
                      <span className={styles.badgePaid}>✓ Paid ({s.method})</span>
                    ) : (
                      <span className={styles.badgePending}>⏳ Pending</span>
                    )}
                  </td>
                  <td>{s.paymentDate}</td>
                  <td>
                    <div className={styles.tableActions}>
                      {s.status === 'Pending' ? (
                        <button className={styles.payBtn} onClick={() => handleOpenPayModal(s)}>
                          Pay Salary
                        </button>
                      ) : (
                        <button className={styles.slipBtn} onClick={() => handleOpenPayslip(s)}>
                          Payslip
                        </button>
                      )}
                      <button className={styles.editBtn} onClick={() => handleOpenEditModal(s)}>
                        Edit Spec
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal: Pay Salary Disbursal */}
      {isPayModalOpen && selectedStaff && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3>Disburse Salary: {selectedStaff.name}</h3>
              <button className={styles.closeModalBtn} onClick={() => setIsPayModalOpen(false)}>&times;</button>
            </div>
            <div className={styles.formGroup}>
              <label>Net Amount Payable:</label>
              <input type="text" readOnly value={`${(selectedStaff.baseSalary + selectedStaff.bonus - selectedStaff.deductions).toLocaleString()} ৳`} />
            </div>
            <div className={styles.formGroup}>
              <label>Select Payment Channel:</label>
              <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="bKash Wallet">bKash Merchant Direct</option>
                <option value="Nagad">Nagad Wallet</option>
                <option value="Bank Transfer">Bank Transfer (City Bank / EBL)</option>
                <option value="Cash">Cash Disbursal</option>
              </select>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.cancelBtn} onClick={() => setIsPayModalOpen(false)}>Cancel</button>
              <button className={styles.saveBtn} onClick={handleConfirmDisburse}>Confirm & Disburse Funds</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Edit Salary Spec */}
      {isEditModalOpen && selectedStaff && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3>Edit Salary Spec: {selectedStaff.name}</h3>
              <button className={styles.closeModalBtn} onClick={() => setIsEditModalOpen(false)}>&times;</button>
            </div>
            <div className={styles.formGroup}>
              <label>Staff Role Title:</label>
              <input type="text" value={editRole} onChange={(e) => setEditRole(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label>Base Monthly Salary (৳):</label>
              <input type="number" value={editBase} onChange={(e) => setEditBase(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label>Performance Allowance / Bonus (৳):</label>
              <input type="number" value={editBonus} onChange={(e) => setEditBonus(e.target.value)} />
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.cancelBtn} onClick={() => setIsEditModalOpen(false)}>Cancel</button>
              <button className={styles.saveBtn} onClick={handleSaveEdit}>Save Specs</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Staff */}
      {isAddStaffModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3>Add New Staff Member</h3>
              <button className={styles.closeModalBtn} onClick={() => setIsAddStaffModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleAddStaffSubmit}>
              <div className={styles.formGroup}>
                <label>Full Name:</label>
                <input type="text" placeholder="e.g. Shakil Ahmed" required value={newStaffName} onChange={(e) => setNewStaffName(e.target.value)} />
              </div>
              <div className={styles.formGroup}>
                <label>Department / Role:</label>
                <input type="text" placeholder="e.g. Sales Specialist" required value={newStaffRole} onChange={(e) => setNewStaffRole(e.target.value)} />
              </div>
              <div className={styles.formGroup}>
                <label>Base Monthly Salary (৳):</label>
                <input type="number" placeholder="25000" required value={newStaffBase} onChange={(e) => setNewStaffBase(e.target.value)} />
              </div>
              <div className={styles.formGroup}>
                <label>Initial Bonus / Allowance (৳):</label>
                <input type="number" placeholder="2000" value={newStaffBonus} onChange={(e) => setNewStaffBonus(e.target.value)} />
              </div>
              <div className={styles.formGroup}>
                <label>Preferred Payment Method:</label>
                <select value={newStaffMethod} onChange={(e) => setNewStaffMethod(e.target.value)}>
                  <option value="bKash Wallet">bKash Wallet</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>
              <div className={styles.modalFooter}>
                <button type="button" className={styles.cancelBtn} onClick={() => setIsAddStaffModalOpen(false)}>Cancel</button>
                <button type="submit" className={styles.saveBtn}>Add Staff Member</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Printable Payslip Receipt */}
      {isPayslipModalOpen && selectedStaff && (
        <div className={styles.modalOverlay}>
          <div className={styles.payslipCard}>
            <div className={styles.payslipHeader}>
              <h2>DULLYMART E-COMMERCE</h2>
              <p>Official Staff Salary Advice & Payslip Receipt</p>
            </div>
            <div className={styles.payslipGrid}>
              <div><strong>Staff ID:</strong> {selectedStaff.id}</div>
              <div><strong>Staff Name:</strong> {selectedStaff.name}</div>
              <div><strong>Role:</strong> {selectedStaff.role}</div>
              <div><strong>Status:</strong> {selectedStaff.status}</div>
              <div><strong>Payment Date:</strong> {selectedStaff.paymentDate}</div>
              <div><strong>Channel:</strong> {selectedStaff.method}</div>
            </div>
            <table className={styles.payslipBreakdown}>
              <tbody>
                <tr>
                  <td>Base Salary</td>
                  <td style={{ textAlign: 'right' }}>{selectedStaff.baseSalary.toLocaleString()} ৳</td>
                </tr>
                <tr>
                  <td>Performance Allowance / Bonus</td>
                  <td style={{ textAlign: 'right' }}>+{selectedStaff.bonus.toLocaleString()} ৳</td>
                </tr>
                <tr>
                  <td>Deductions</td>
                  <td style={{ textAlign: 'right' }}>-{selectedStaff.deductions.toLocaleString()} ৳</td>
                </tr>
                <tr>
                  <td className={styles.payslipTotal}>Total Disbursed Net Salary</td>
                  <td style={{ textAlign: 'right' }} className={styles.payslipTotal}>
                    {(selectedStaff.baseSalary + selectedStaff.bonus - selectedStaff.deductions).toLocaleString()} ৳
                  </td>
                </tr>
              </tbody>
            </table>
            <button className={styles.printBtn} onClick={() => window.print()}>Print Payslip Receipt</button>
            <button className={styles.cancelBtn} style={{ width: '100%', marginTop: '8px' }} onClick={() => setIsPayslipModalOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
