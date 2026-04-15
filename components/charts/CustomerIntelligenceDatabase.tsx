'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { proposition1Data, proposition2Data, proposition3Data } from '@/lib/customer-database-data'




interface PropositionProps {
  title: string
  badge: string
  badgeColor: string
  columnCount: number
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Proposition({ title, badge, badgeColor, columnCount, isOpen, onToggle, children }: PropositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColor}`}>{badge}</span>
          <span className="text-base font-semibold text-black">{title}</span>
          <span className="text-xs text-gray-400 font-normal">{columnCount} columns · 15 customers</span>
        </div>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPropositions, setOpenPropositions] = useState<Set<number>>(new Set([1, 2, 3]))

  const toggleProposition = (num: number) => {
    setOpenPropositions(prev => {
      const next = new Set(prev)
      next.has(num) ? next.delete(num) : next.add(num)
      return next
    })
  }

  const cell = (val: string | number | undefined) => {
    const s = val !== undefined && val !== '' ? String(val) : ''
    return s || <span className="text-gray-300">—</span>
  }

  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Business Overview</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Industry Vertical</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Customer Size / Scale</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
          </tr>
        </thead>
        <tbody>
          {proposition1Data.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{row.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black font-medium">{row.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.businessOverview)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.industryVertical)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.totalAnnualRevenue)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.customerSizeScale)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyContactPerson)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.designationRole)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.emailAddress)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.phoneWhatsApp)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.linkedInProfile)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.websiteUrl)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour Metrics
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Business Overview</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Industry Vertical</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Customer Size / Scale</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Buying Criteria</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Pain Points</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Upcoming Triggers and Initiatives</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Budget Ownership</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Procurement Model</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Engagement Type</th>
          </tr>
        </thead>
        <tbody>
          {proposition2Data.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{row.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black font-medium">{row.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.businessOverview)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.industryVertical)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.totalAnnualRevenue)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.customerSizeScale)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyContactPerson)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.designationRole)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.emailAddress)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.phoneWhatsApp)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.linkedInProfile)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.websiteUrl)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyBuyingCriteria)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyPainPoints)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.upcomingTriggers)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.budgetOwnership)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.procurementModel)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.preferredEngagementType)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th rowSpan={2} className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-black min-w-[50px]">S.No.</th>
            <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#90EE90] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Professional Drivers
            </th>
            <th colSpan={3} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Purchasing Behaviour Metrics
            </th>
            <th colSpan={3} className="bg-[#D4A574] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Solution Requirements
            </th>
            <th colSpan={2} className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Name/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Business Overview</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Industry Vertical</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Total Annual Revenue (US$ Million)</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Customer Size / Scale</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Website URL</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Buying Criteria</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Key Pain Points</th>
            <th className="bg-[#C8F7C5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Upcoming Triggers and Initiatives</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Budget Ownership</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">Procurement Model</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Engagement Type</th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Solution Type</th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Deployment Model</th>
            <th className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Performance Expectations</th>
            <th className="bg-[#FFD1DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Customer Benchmarking Summary (Potential Customers)</th>
            <th className="bg-[#FFD1DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Additional Comments/Notes By CMI Team</th>
          </tr>
        </thead>
        <tbody>
          {proposition3Data.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{row.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black font-medium">{row.customerName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.businessOverview)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.industryVertical)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.totalAnnualRevenue)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.customerSizeScale)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyContactPerson)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.designationRole)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.emailAddress)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.phoneWhatsApp)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.linkedInProfile)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.websiteUrl)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyBuyingCriteria)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.keyPainPoints)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.upcomingTriggers)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.budgetOwnership)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.procurementModel)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.preferredEngagementType)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.preferredSolutionType)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.preferredDeploymentModel)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.performanceExpectations)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.customerBenchmarkingSummary)}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{cell(row.additionalComments)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-black mb-1">Customer Intelligence Database</h2>
        <p className="text-sm text-gray-600">North America &amp; Europe Sales Training Market</p>
        <p className="text-xs text-gray-400 mt-0.5">Verified directory and insight on customers &mdash; 3 proposition tiers</p>
      </div>

      <Proposition
        title="Proposition 1 - Basic"
        badge="Basic"
        badgeColor="bg-blue-100 text-blue-700"
        columnCount={12}
        isOpen={openPropositions.has(1)}
        onToggle={() => toggleProposition(1)}
      >
        {renderProposition1Table()}
      </Proposition>

      <Proposition
        title="Proposition 2 - Advance"
        badge="Advance"
        badgeColor="bg-green-100 text-green-700"
        columnCount={18}
        isOpen={openPropositions.has(2)}
        onToggle={() => toggleProposition(2)}
      >
        {renderProposition2Table()}
      </Proposition>

      <Proposition
        title="Proposition 3 - Premium"
        badge="Premium"
        badgeColor="bg-purple-100 text-purple-700"
        columnCount={23}
        isOpen={openPropositions.has(3)}
        onToggle={() => toggleProposition(3)}
      >
        {renderProposition3Table()}
      </Proposition>
    </div>
  )
}
