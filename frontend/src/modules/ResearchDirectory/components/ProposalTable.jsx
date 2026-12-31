import {
  getCategoryPillClass,
  getDomainBadgeClass,
} from '../utils/formatters';

export default function ProposalTable({ proposals }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th
                scope="col"
                className="w-14 px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                #
              </th>
              <th
                scope="col"
                className="min-w-[280px] px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Research Title
              </th>
              <th
                scope="col"
                className="min-w-[200px] px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Affiliation / Organization
              </th>
              <th
                scope="col"
                className="min-w-[190px] px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Domain
              </th>
              <th
                scope="col"
                className="min-w-[150px] px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Category
              </th>
              <th
                scope="col"
                className="min-w-[140px] px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Est. Budget
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {proposals.map((proposal) => {
              const hasBudget = proposal.budgetNumeric !== null;
              return (
                <tr
                  key={proposal.id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="tabular-nums whitespace-nowrap px-4 py-3.5 align-top text-xs text-slate-400">
                    {proposal.id}
                  </td>
                  <td className="px-4 py-3.5 align-top font-semibold leading-snug text-slate-900">
                    {proposal.title}
                  </td>
                  <td className="px-4 py-3.5 align-top text-xs font-medium text-slate-700">
                    <span
                      className={
                        proposal.affiliation === 'Not Specified'
                          ? 'italic text-slate-400'
                          : ''
                      }
                    >
                      {proposal.affiliation}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${getDomainBadgeClass(
                        proposal.domain
                      )}`}
                    >
                      {proposal.domain}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    <span
                      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${getCategoryPillClass(
                        proposal.category
                      )}`}
                    >
                      {proposal.category}
                    </span>
                  </td>
                  <td
                    className={`tabular-nums whitespace-nowrap px-4 py-3.5 text-right align-top font-semibold ${
                      hasBudget
                        ? 'text-emerald-700'
                        : 'font-normal italic text-slate-400'
                    }`}
                  >
                    {proposal.budgetDisplay}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
