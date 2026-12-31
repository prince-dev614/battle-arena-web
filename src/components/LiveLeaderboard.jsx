import React, { useEffect, useState } from 'react';
import { Trophy, Crown, AlertCircle, RefreshCw } from 'lucide-react';
import { fetchLiveLeaderboard } from '../firebase';

export default function LiveLeaderboard() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null);

  const loadData = async () => {
    setLoading(true);
    const { data, error } = await fetchLiveLeaderboard();
    setPlayers(error ? [] : data);
    setErrorStatus(error);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <section id="leaderboard" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-bold uppercase tracking-widest mb-4">
          <Trophy className="w-4 h-4" /> Read-Only Live Leaderboard
        </div>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-wider uppercase">
          Top <span className="text-[#F5B942] text-glow-gold">Champions</span>
        </h2>
      </div>

      {loading ? (
        <div className="py-14 text-center text-gray-400 flex flex-col items-center gap-3">
          <RefreshCw className="w-7 h-7 text-[#00B7FF] animate-spin" />
          <p className="text-sm font-semibold uppercase tracking-wider">Loading verified rankings...</p>
        </div>
      ) : errorStatus === 'READ_PERMISSION_PENDING' ? (
        <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-glass border border-[#F5B942]/30 text-center">
          <AlertCircle className="w-10 h-10 text-[#F5B942] mx-auto mb-3" />
          <h3 className="font-display font-bold text-xl text-white uppercase tracking-wider">
            Live Public Read Pending
          </h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">
            Firestore security rules currently allow reading <code className="text-[#00B7FF]">leaderboard</code> only for signed-in app users. No fake scores are shown here.
          </p>
        </div>
      ) : players.length === 0 ? (
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-glass border border-white/15 text-center text-gray-400">
          <Trophy className="w-8 h-8 mx-auto mb-3 text-gray-500" />
          <p className="text-base font-bold text-white">No rankings yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {players.slice(0, 3).map((p, idx) => {
              const styles = [
                { label: 'Champion', border: 'border-[#F5B942]', shadow: 'shadow-neon-gold', color: 'text-[#F5B942]', rank: '1st' },
                { label: 'Runner-Up', border: 'border-slate-300', shadow: '', color: 'text-slate-300', rank: '2nd' },
                { label: '3rd Place', border: 'border-amber-600', shadow: '', color: 'text-amber-500', rank: '3rd' },
              ][idx];
              return (
                <div key={p.id} className={`p-6 rounded-2xl bg-glass border ${styles.border} ${styles.shadow} text-center relative`}>
                  <span className="absolute top-3 right-4 text-xs font-mono text-gray-400">#{styles.rank}</span>
                  <Crown className={`w-9 h-9 mx-auto mb-2 ${styles.color}`} />
                  <span className={`text-xs font-display font-bold uppercase tracking-widest ${styles.color}`}>{styles.label}</span>
                  <h4 className="font-bold text-xl text-white mt-1">{p.displayName}</h4>
                  {p.username && <span className="text-xs text-gray-400">@{p.username}</span>}
                  <div className="mt-4 pt-3 border-t border-white/10 flex justify-around text-xs">
                    <div><span className="text-gray-400 block">Points</span><strong className="text-white text-sm font-mono">{p.points}</strong></div>
                    <div><span className="text-gray-400 block">Wins</span><strong className="text-white text-sm font-mono">{p.wins}</strong></div>
                  </div>
                </div>
              );
            })}
          </div>

          {players.length > 3 && (
            <div className="max-w-4xl mx-auto rounded-2xl bg-glass border border-white/10 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#090F22] text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-white/10">
                  <tr>
                    <th className="py-3 px-5">Rank</th>
                    <th className="py-3 px-5">Player</th>
                    <th className="py-3 px-5 text-center">Wins</th>
                    <th className="py-3 px-5 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {players.slice(3).map((p, i) => (
                    <tr key={p.id} className="hover:bg-white/5">
                      <td className="py-3 px-5 font-mono text-gray-400 font-bold">#{i + 4}</td>
                      <td className="py-3 px-5">
                        <div className="font-bold text-white">{p.displayName}</div>
                        {p.username && <div className="text-xs text-gray-400">@{p.username}</div>}
                      </td>
                      <td className="py-3 px-5 text-center font-mono text-gray-300">{p.wins}</td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-[#00B7FF]">{p.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}