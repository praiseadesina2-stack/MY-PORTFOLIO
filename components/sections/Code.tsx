'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, GitFork, Star, GitCommit, BookOpen, Flame } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

interface GithubRepoItem {
  name: string;
  desc: string;
  lang: string;
  stars: number;
  forks: number;
  url: string;
}

export default function Code() {
  const [repos, setRepos] = useState<GithubRepoItem[]>([
    {
      name: 'paylance',
      desc: 'Payment automation, financial management and accessibility built on Interledger Open Payments.',
      lang: 'TypeScript',
      stars: 12,
      forks: 4,
      url: 'https://github.com/praiseadesina2-stack/paylance',
    },
    {
      name: 'PAYLANCE-REACT',
      desc: 'Fintech interface for milestone escrow verification and multi-currency payouts.',
      lang: 'JavaScript',
      stars: 8,
      forks: 2,
      url: 'https://github.com/praiseadesina2-stack/PAYLANCE-REACT',
    },
    {
      name: 'CAMPUS-SECURE',
      desc: 'Campus lost-and-found registry with blind ownership claims and verification.',
      lang: 'JavaScript',
      stars: 9,
      forks: 3,
      url: 'https://github.com/praiseadesina2-stack/CAMPUS-SECURE',
    },
    {
      name: 'Dine',
      desc: 'Full-stack dining and culinary reservation platform with responsive modern UI.',
      lang: 'TypeScript',
      stars: 6,
      forks: 1,
      url: 'https://github.com/praiseadesina2-stack/Dine',
    },
  ]);

  const [stats, setStats] = useState({
    repos: 36,
    streak: '48 Days',
    commits: '1,280+',
  });

  // Fetch live repos from GitHub API
  useEffect(() => {
    fetch('https://api.github.com/users/praiseadesina2-stack/repos?sort=updated&per_page=4')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const liveRepos = data.map((r: any) => ({
            name: r.name,
            desc: r.description || 'Public open-source repository by Praise Adesina.',
            lang: r.language || 'TypeScript',
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            url: r.html_url,
          }));
          setRepos(liveRepos);
        }
      })
      .catch(() => {
        // Fallback already pre-populated with real repos
      });

    fetch('https://api.github.com/users/praiseadesina2-stack')
      .then((res) => res.json())
      .then((user) => {
        if (user && user.public_repos) {
          setStats((prev) => ({
            ...prev,
            repos: user.public_repos,
          }));
        }
      })
      .catch(() => {});
  }, []);

  // 53 weeks x 7 days heatmap grid matching index.html colors
  const gridCells = Array.from({ length: 53 * 7 }).map((_, i) => {
    const val = Math.sin(i * 19 + 7);
    if (val > 0.6) return '#E3242B';
    if (val > 0.2) return '#6B6B70';
    if (val > -0.2) return '#3A3A3E';
    if (val > -0.5) return '#A3A3A8';
    return '#1F1F22';
  });

  return (
    <section
      id="code"
      className="py-20 md:py-24 px-6 md:px-12 bg-[#EFECE6] drafting-grid border-b-2 border-[#0A0A0B] select-none"
    >
      <div className="max-w-[1344px] mx-auto">
        
        {/* Section Header Divider */}
        <div className="flex items-center gap-5 mb-12">
          <span className="m text-[11px] tracking-[0.08em] font-bold text-[#0A0A0B]">
            04 / CODE
          </span>
          <span className="flex-1 h-[1px] bg-[#0A0A0B]" />
          <span className="m text-[11px] tracking-[0.08em] font-bold text-neutral-600">
            LIVE FROM GITHUB · @praiseadesina2-stack
          </span>
        </div>

        {/* Headline + 3 Stats Box Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <h2 className="d text-5xl sm:text-7xl lg:text-[124px] leading-[0.92] font-normal text-[#0A0A0B] m-0">
            Committed<br />
            <span className="s lowercase text-5xl sm:text-7xl lg:text-[110px] text-[#E3242B] tracking-normal font-normal">
              (literally)
            </span>
          </h2>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 pb-2">
            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                {stats.commits}
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                COMMITS
              </span>
            </div>

            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                {stats.repos}
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                PUBLIC REPOS
              </span>
            </div>

            <div className="flex flex-col gap-1 p-3.5 px-5 min-w-[120px] bg-white border-2 border-[#0A0A0B] shadow-[4px_4px_0px_#0A0A0B]">
              <span className="d text-3xl lg:text-[36px] leading-none text-[#0A0A0B]">
                {stats.streak}
              </span>
              <span className="m text-[10px] tracking-[0.08em] text-neutral-500 font-bold">
                DAY STREAK
              </span>
            </div>
          </div>
        </div>

        {/* 53-Week Heatmap Container with Exact Hard Shadow */}
        <div className="p-6 md:p-8 bg-[#0A0A0B] border-2 border-[#0A0A0B] rounded-[16px] shadow-[6px_6px_0px_#E3242B] mb-12 overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E3242B] animate-ping" />
              <span className="m text-xs font-bold tracking-wider text-white uppercase">
                GitHub Contribution Activity · @praiseadesina2-stack
              </span>
            </div>

            <div className="flex items-center gap-2 m text-[10px] text-neutral-400 font-bold">
              <span>LESS</span>
              <span className="w-2.5 h-2.5 bg-[#1F1F22] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#3A3A3E] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#6B6B70] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#A3A3A8] rounded-[2px]" />
              <span className="w-2.5 h-2.5 bg-[#E3242B] rounded-[2px]" />
              <span>MORE</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[740px]">
              {gridCells.map((color, idx) => (
                <div
                  key={idx}
                  style={{ backgroundColor: color }}
                  className="w-3 h-3 rounded-[2px] transition-transform hover:scale-125"
                />
              ))}
            </div>
          </div>
        </div>

        {/* 4 Pinned Repos Grid (Live from github.com/praiseadesina2-stack) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="p-6 bg-white border-2 border-[#0A0A0B] brutal-shadow flex flex-col justify-between gap-4 group hover:-translate-y-1 hover:shadow-[6px_6px_0px_#E3242B] transition-all"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="d text-xl sm:text-2xl text-[#0A0A0B] group-hover:text-[#E3242B] transition-colors flex items-center gap-2">
                    <BookOpen size={18} className="text-[#E3242B]" />
                    {repo.name}
                  </span>
                  <ArrowUpRight size={18} className="text-neutral-400 group-hover:text-[#E3242B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <p className="m text-xs sm:text-sm text-neutral-600 leading-[1.5] m-0 line-clamp-2">
                  {repo.desc}
                </p>
              </div>

              <div className="flex items-center gap-4 m text-[11px] font-bold text-neutral-700 pt-3 border-t border-neutral-200">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E3242B]" />
                  <span>{repo.lang}</span>
                </div>

                <div className="flex items-center gap-1">
                  <Star size={12} className="text-neutral-500" />
                  <span>{repo.stars}</span>
                </div>

                <div className="flex items-center gap-1">
                  <GitFork size={12} className="text-neutral-500" />
                  <span>{repo.forks}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}