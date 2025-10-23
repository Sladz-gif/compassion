import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import styles from '../styles/Donate.module.css';
import Modal from '../components/Modal';
import { addDonation, addSponsor } from '../utils/adminData';

const amounts = [50, 100, 200];

export default function DonatePage() {
    const [amount, setAmount] = useState<number>(100);
    const [recurring, setRecurring] = useState<'once' | 'monthly'>('once');
    const [name, setName] = useState('');
    const [method, setMethod] = useState<'card' | 'momo'>('card');
    const [momoPhone, setMomoPhone] = useState('');
    const [momoNetwork, setMomoNetwork] = useState<'MTN' | 'Vodafone' | 'AirtelTigo'>('MTN');
    const [open, setOpen] = useState(false);
    const [receipt, setReceipt] = useState<{ name: string; amount: number; recurring: string } | null>(null);

    function submitDonation(e: React.FormEvent) {
        e.preventDefault();
        const donorName = name || 'Anonymous';
        const methodLabel = method === 'momo' ? `Mobile Money (${momoNetwork})` : 'Card';
        addDonation(donorName, amount, `${methodLabel} (Simulated)`);
        setReceipt({ name: donorName, amount, recurring });
        setOpen(true);
    }

    // Sponsorship flow (simulated)
    const [sponsorName, setSponsorName] = useState('');
    const [tier, setTier] = useState<'Bronze' | 'Silver' | 'Gold'>('Bronze');
    function sponsor() {
        addSponsor(sponsorName || 'Anonymous', tier);
        setReceipt({ name: sponsorName || 'Anonymous', amount: tier === 'Gold' ? 300 : tier === 'Silver' ? 150 : 80, recurring: 'monthly' });
        setOpen(true);
    }

    return (
        <Layout title="Donate">
            <section className="container">
                <h1>Donations & Sponsorship</h1>
                <p>Your generosity equips children in Ghana with education, health care, and hope.</p>

                <div className={styles.grid}>
                    <form className={styles.card} onSubmit={submitDonation} aria-label="Donation form">
                        <h3>Make a Donation</h3>
                        <label className={styles.block}>
                            <span>Donor name</span>
                            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                        </label>
                        <div className={styles.amounts}>
                            {amounts.map((a) => (
                                <button type="button" key={a} aria-label={`GHS ${a}`} className={amount === a ? styles.amountSelected : styles.amount} onClick={() => setAmount(a)}>GHS {a}</button>
                            ))}
                            <input className={styles.custom} type="number" min={1} placeholder="Custom" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
                        </div>
                        <div className={styles.toggle} role="group" aria-label="Donation frequency">
                            <button type="button" className={recurring === 'once' ? styles.tSelected : ''} onClick={() => setRecurring('once')}>One-time</button>
                            <button type="button" className={recurring === 'monthly' ? styles.tSelected : ''} onClick={() => setRecurring('monthly')}>Monthly</button>
                        </div>
                        <div className={styles.methodToggle} role="group" aria-label="Payment method">
                            <button type="button" className={`${styles.pillBtn} ${method === 'card' ? styles.pillActive : ''}`} onClick={() => setMethod('card')}>Pay with Card</button>
                            <button type="button" className={`${styles.pillBtn} ${method === 'momo' ? styles.pillActive : ''}`} onClick={() => setMethod('momo')}>Pay with Mobile Money</button>
                        </div>
                        {method === 'card' ? (
                            <div className={styles.paymentStub}>
                                <label className={styles.block}>
                                    <span>Card number</span>
                                    <input placeholder="4242 4242 4242 4242" required={method === 'card'} />
                                </label>
                                <div className={styles.row}>
                                    <label className={styles.block}><span>Expiry</span><input placeholder="MM/YY" required={method === 'card'} /></label>
                                    <label className={styles.block}><span>CVC</span><input placeholder="CVC" required={method === 'card'} /></label>
                                </div>
                            </div>
                        ) : (
                            <div className={styles.paymentStub}>
                                <div className={styles.row}>
                                    <label className={styles.block}><span>Network</span>
                                        <select value={momoNetwork} onChange={(e) => setMomoNetwork(e.target.value as any)}>
                                            <option>MTN</option>
                                            <option>Vodafone</option>
                                            <option>AirtelTigo</option>
                                        </select>
                                    </label>
                                    <label className={styles.block}><span>Phone number</span><input inputMode="numeric" placeholder="e.g. 0241234567" value={momoPhone} onChange={(e) => setMomoPhone(e.target.value)} required={method === 'momo'} /></label>
                                </div>
                                <p className={styles.helpText}>This is a demo. We will simulate a prompt on your phone.</p>
                            </div>
                        )}
                        <button className={styles.primaryBtn} aria-label="Submit donation">Donate GHS {amount}</button>
                    </form>

                    <div className={styles.card}>
                        <h3>Sponsorship</h3>
                        <ol className={styles.steps}>
                            <li>Choose a sponsorship tier</li>
                            <li>We match you with a child</li>
                            <li>Receive updates and letters</li>
                        </ol>
                        <label className={styles.block}>
                            <span>Your name</span>
                            <input value={sponsorName} onChange={(e) => setSponsorName(e.target.value)} placeholder="Sponsor name" />
                        </label>
                        <div className={styles.row}>
                            <label className={styles.block}><span>Tier</span>
                                <select value={tier} onChange={(e) => setTier(e.target.value as any)}>
                                    <option>Bronze</option>
                                    <option>Silver</option>
                                    <option>Gold</option>
                                </select>
                            </label>
                        </div>
                        <button onClick={sponsor} className={styles.secondaryBtn} aria-label="Sponsor a child">Sponsor a child</button>
                    </div>
                </div>
            </section>

            <Modal isOpen={open} onClose={() => setOpen(false)} title="Receipt">
                {receipt && (
                    <div className={styles.receipt}>
                        <p>Thank you, <strong>{receipt.name}</strong>!</p>
                        <p>Amount: <strong>GHS {receipt.amount}</strong></p>
                        <p>Type: <strong>{receipt.recurring}</strong></p>
                        <p>This is a simulated receipt. No payment was processed.</p>
                    </div>
                )}
            </Modal>
        </Layout>
    );
}


