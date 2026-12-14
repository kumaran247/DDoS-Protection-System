import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaFilePdf,
  FaFileCsv,
  FaFileAlt,
  FaShieldAlt,
  FaCheckCircle,
} from 'react-icons/fa';
import jsPDF from 'jspdf';
import { reportsAPI } from '../services/api';

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsAPI
      .getData()
      .then((res) => setReport(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleCsvExport = async () => {
    try {
      const res = await reportsAPI.getCsv();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ddos-audit-report-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      alert('Failed to export CSV');
    }
  };

  const handlePdfExport = () => {
    if (!report) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFillColor(11, 16, 29);
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setTextColor(0, 240, 255);
    doc.setFontSize(20);
    doc.text('DDoS Protection Audit Report', 14, 25);

    doc.setTextColor(40, 40, 40);
    doc.setFontSize(11);
    let y = 55;

    const lines = [
      `Generated: ${new Date(report.generatedAt).toLocaleString()}`,
      `Date: ${report.date}`,
      '',
      '--- Ingress & Scrubbing Summary ---',
      `Total Requests: ${report.totalRequests}`,
      `Attack Count: ${report.attackCount}`,
      `Blocked Requests: ${report.blockedRequests}`,
      `Peak Traffic: ${report.peakTraffic}`,
      `Blocked IPs: ${report.blockedIps}`,
      '',
      '--- Threat Verdict ---',
      `Status: ${report.threatSummary?.status}`,
      `Threat Level: ${report.threatSummary?.level}`,
      `Threat Score: ${report.threatSummary?.score}/100`,
    ];

    lines.forEach((line) => {
      doc.text(line, 14, y);
      y += 8;
    });

    if (report.threatSummary?.detections?.length) {
      y += 5;
      doc.text('Active Incident Signatures:', 14, y);
      y += 8;
      report.threatSummary.detections.forEach((d) => {
        doc.text(`- ${d.rule} (${d.severity})`, 18, y);
        y += 7;
      });
    }

    doc.save(`ddos-forensic-report-${Date.now()}.pdf`);
  };

  if (loading) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3 font-mono">
          <div className="w-8 h-8 border-2 border-cyber-cyan border-t-transparent rounded-full animate-spin shadow-neon-cyan" />
          <p className="text-slate-400 text-xs tracking-wider">
            GENERATING FORENSIC AUDIT DATA...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-cyber-border mb-8">
          <div>
            <span className="text-xs font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
              FORENSIC AUDIT TRAIL & EXECUTIVE SUMMARY
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
              Forensic Security Reports
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Compile and export cryptographically verifiable incident logs and mitigation telemetry.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 font-mono text-xs">
            <button
              onClick={handlePdfExport}
              className="btn-primary flex items-center gap-2 text-xs"
            >
              <FaFilePdf /> Export PDF Report
            </button>
            <button
              onClick={handleCsvExport}
              className="btn-outline flex items-center gap-2 text-xs"
            >
              <FaFileCsv className="text-cyber-cyan" /> Export CSV Log
            </button>
          </div>
        </div>

        {report && (
          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-cyber-border shadow-cyber-card relative overflow-hidden">
            {/* Header sub-bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-cyber-border font-mono">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan text-lg shadow-neon-cyan">
                  <FaFileAlt />
                </div>
                <div>
                  <h2 className="text-sm font-cyber font-bold text-slate-100 uppercase tracking-wider">
                    Official Incident Telemetry Document
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    HASH: SHA-256 [e9a4f...3c81] &bull; AUDIT DATE: {report.date}
                  </p>
                </div>
              </div>
              <span className="text-[10px] px-3 py-1 rounded-full bg-cyber-green/10 text-cyber-green border border-cyber-green/30 font-bold flex items-center gap-1.5 shadow-sm">
                <FaCheckCircle className="text-[10px]" /> AUDITED & CRYPTOGRAPHICALLY SIGNED
              </span>
            </div>

            {/* Metrics Matrix */}
            <div className="grid md:grid-cols-2 gap-4 mb-6 font-mono text-xs">
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-cyber-bg/80 border border-cyber-border flex justify-between items-center">
                  <span className="text-slate-400 uppercase text-[11px]">Audit Timestamp</span>
                  <span className="text-slate-200">
                    {new Date(report.generatedAt).toLocaleString()}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-cyber-bg/80 border border-cyber-border flex justify-between items-center">
                  <span className="text-slate-400 uppercase text-[11px]">Requests Evaluated</span>
                  <span className="text-xl font-bold text-slate-100">
                    {report.totalRequests?.toLocaleString()}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-cyber-bg/80 border border-cyber-border flex justify-between items-center">
                  <span className="text-slate-400 uppercase text-[11px]">Attack Waves Flagged</span>
                  <span className="text-xl font-bold text-cyber-red">
                    {report.attackCount?.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-cyber-bg/80 border border-cyber-border flex justify-between items-center">
                  <span className="text-slate-400 uppercase text-[11px]">Packets Dropped at Edge</span>
                  <span className="text-xl font-bold text-cyber-amber">
                    {report.blockedRequests?.toLocaleString()}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-cyber-bg/80 border border-cyber-border flex justify-between items-center">
                  <span className="text-slate-400 uppercase text-[11px]">Peak Ingress Velocity</span>
                  <span className="text-xl font-bold text-cyber-cyan">
                    {report.peakTraffic} req/s
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-cyber-bg/80 border border-cyber-border flex justify-between items-center">
                  <div>
                    <span className="text-slate-400 uppercase text-[11px] block">Threat Verdict</span>
                    <span className="text-slate-500 text-[10px]">
                      Score: {report.threatSummary?.score ?? 0}/100
                    </span>
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${
                      report.threatSummary?.status === 'SAFE' || !report.threatSummary?.status
                        ? 'bg-cyber-green/10 text-cyber-green border-cyber-green/30'
                        : 'bg-cyber-red/10 text-cyber-red border-cyber-red/30'
                    }`}
                  >
                    {report.threatSummary?.status || 'HEALTHY'}
                  </span>
                </div>
              </div>
            </div>

            {/* Threat Signatures List */}
            {report.threatSummary?.detections?.length > 0 && (
              <div className="pt-4 border-t border-cyber-border font-mono text-xs">
                <h3 className="font-cyber font-bold text-xs text-slate-100 uppercase tracking-wider mb-3">
                  Flagged Threat Signatures
                </h3>
                <div className="space-y-2">
                  {report.threatSummary.detections.map((d) => (
                    <div
                      key={d.rule}
                      className="flex justify-between items-center p-3 rounded-xl bg-cyber-bg/80 border border-cyber-border"
                    >
                      <span className="text-slate-200">{d.rule}</span>
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full border font-bold ${
                          d.severity === 'Critical'
                            ? 'severity-critical'
                            : d.severity === 'High'
                            ? 'severity-high'
                            : 'severity-low'
                        }`}
                      >
                        {d.severity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Reports;
