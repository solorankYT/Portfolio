import { ArrowUpRight, Award } from "lucide-react";

const certificates = [
  {
    title: "Oracle Database SQL Certified Associate",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=F48C08D594ADA2515717124E534D1E640D674F5F6A57EE93955B839A5237AD60",
  },
  {
    title: "Oracle Database PL/SQL Certified Professional",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=5B4DD06F9F1FAC6E2EBCF934EF539793A149FD7BD68CCDCE8729DA9C29614CCD",
  },
  {
    title: "Oracle Cloud Infrastructure Foundations Certified Associate",
  },
  {
    title: "Oracle Cloud Infrastructure AI Foundations Certified Associate",
  },
];

export default function Certificate() {
  return (
    <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2" role="list">
      {certificates.map(({ title, link }) => (
        <li key={title} className="flex gap-3.5">
          <Award className="mt-0.5 h-6 w-6 shrink-0 text-yellow-400" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-semibold leading-snug text-white">{title}</h3>
            <p className="mt-0.5 text-gray-400">Oracle, <time dateTime="2026">2026</time></p>
            {link && (
              <a
                className="inline-flex min-h-11 items-center gap-1 font-medium text-yellow-400 underline decoration-yellow-400/40 underline-offset-4 transition-colors hover:decoration-yellow-400"
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify<span className="sr-only"> {title} (opens in a new tab)</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
