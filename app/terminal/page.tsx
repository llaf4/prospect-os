'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sampleLeads } from '@/data/sampleLeads';

export default function Terminal() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedLead, setSelectedLead] = useState(sampleLeads[0]);

  const marketData = {
    medianPrice: 485000,
    medianPriceChange: 8.2,
    avgDaysOnMarket: 42,
    avgDaysChange: -5,
    totalListings: 1247,
    listingsChange: 12,
    foreclosureRate: 2.4,
    foreclosureChange: 15,
    weeklyTrend: [420, 435, 448, 462, 475, 485]
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-80 bg-[#1a1a2e] border-r border-emerald-500/20 p-6 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-emerald-500 font-bold text-lg mb-4">Miami Market Analytics</h2>
          </div>

          {/* Median Price */}
          <div className="mb-6 p-4 bg-[#0a0a0f]/50 rounded-lg border border-emerald-500/10">
            <div className="text-gray-400 text-sm mb-1">Median Price</div>
            <div className="text-2xl font-bold text-white">${(marketData.medianPrice / 1000).toFixed(0)}K</div>
            <div className="text-emerald-500 text-sm">↑ {marketData.medianPriceChange}% vs last week</div>
          </div>

          {/* Days on Market */}
          <div className="mb-6 p-4 bg-[#0a0a0f]/50 rounded-lg border border-emerald-500/10">
            <div className="text-gray-400 text-sm mb-1">Avg Days on Market</div>
            <div className="text-2xl font-bold text-white">{marketData.avgDaysOnMarket} days</div>
            <div className="text-emerald-500 text-sm">↓ {Math.abs(marketData.avgDaysChange)} days faster</div>
          </div>

          {/* Total Listings */}
          <div className="mb-6 p-4 bg-[#0a0a0f]/50 rounded-lg border border-emerald-500/10">
            <div className="text-gray-400 text-sm mb-1">Total Listings</div>
            <div className="text-2xl font-bold text-white">{marketData.totalListings}</div>
            <div className="text-emerald-500 text-sm">↑ {marketData.listingsChange}% new this week</div>
          </div>

          {/* Foreclosure Rate */}
          <div className="mb-6 p-4 bg-[#0a0a0f]/50 rounded-lg border border-emerald-500/10">
            <div className="text-gray-400 text-sm mb-1">Foreclosure Rate</div>
            <div className="text-2xl font-bold text-white">{marketData.foreclosureRate}%</div>
            <div className="text-emerald-500 text-sm">↑ {marketData.foreclosureChange}% opportunity</div>
          </div>

          {/* 6-Week Trend Chart */}
          <div className="mb-6 p-4 bg-[#0a0a0f]/50 rounded-lg border border-emerald-500/10">
            <div className="text-gray-400 text-sm mb-3">6-Week Price Trend ($K)</div>
            <div className="flex items-end gap-2 h-24">
              {marketData.weeklyTrend.map((value, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t hover:opacity-80 transition-opacity relative group"
                  style={{ height: `${(value / 485) * 100}%` }}
                >
                  <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    ${value}K
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Market Sentiment */}
          <div className="p-4 bg-[#0a0a0f]/50 rounded-lg border border-emerald-500/10">
            <div className="text-gray-400 text-sm mb-2">Market Sentiment</div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-emerald-500 font-semibold">HOT SELLER'S MARKET</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Terminal Area */}
      <div className="flex-1 flex flex-col">
        {/* Terminal Header */}
        <div className="bg-[#1a1a2e] border-b border-emerald-500/20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* macOS Window Controls */}
            <div className="flex gap-2">
              <Link href="/" className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors"></Link>
              <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors"></div>
              <div 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-3 h-3 rounded-full bg-emerald-500 hover:bg-emerald-600 transition-colors cursor-pointer"
              ></div>
            </div>
            <span className="text-gray-400 text-sm ml-4">prospect-os ~ miami-dade</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm font-mono">
              {sampleLeads.length} leads loaded
            </span>
          </div>
        </div>

        {/* Terminal Content */}
        <div className="flex-1 p-6 overflow-y-auto font-mono text-sm">
          <div className="mb-6">
            <span className="text-emerald-500">$ </span>
            <span className="text-white">prospect-os --scan miami-dade --filter motivated</span>
          </div>

          <div className="text-gray-400 mb-6">
            Scanning Miami-Dade County records...<br/>
            Found {sampleLeads.length} motivated sellers
          </div>

          {/* Leads List */}
          <div className="space-y-4">
            {sampleLeads.map((lead) => (
              <div
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedLead.id === lead.id
                    ? 'bg-emerald-500/10 border-emerald-500'
                    : 'bg-[#1a1a2e] border-emerald-500/20 hover:border-emerald-500/40'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-white font-semibold text-base">
                      {lead.address}
                    </div>
                    <div className="text-gray-400">
                      {lead.city}, FL {lead.zip}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      lead.status === 'HOT'
                        ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500'
                        : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500'
                    }`}
                  >
                    {lead.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Owner: </span>
                    <span className="text-white">{lead.owner}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Type: </span>
                    <span className="text-white">{lead.type}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Equity: </span>
                    <span className="text-emerald-500 font-bold">
                      ${(lead.equity / 1000).toFixed(0)}K
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">ARV: </span>
                    <span className="text-white">
                      ${(lead.arv / 1000).toFixed(0)}K
                    </span>
                  </div>
                </div>

                <div className="mt-2 text-xs text-gray-500">
                  Last sale: {lead.lastSale}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-gray-500">
            <span className="text-emerald-500">$ </span>
            <span className="animate-pulse">_</span>
          </div>
        </div>
      </div>
    </div>
  );
}
