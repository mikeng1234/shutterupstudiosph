export function SiteFooter() {
  return (
    <footer className="bg-[#efeff1] py-12 text-neutral-600">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 text-sm sm:grid-cols-3">
        <div>
          <p className="font-serif text-lg text-neutral-900">
            Shutter UP Studios
          </p>
          <p className="mt-1 text-neutral-500">by AJ Manabat</p>
          <p className="mt-4 text-neutral-600">
            Capturing moments, creating memories.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500">
            Contact
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href="tel:+639948193170"
                className="hover:text-neutral-900"
              >
                0994 819 3170
              </a>
            </li>
            <li>
              <a
                href="mailto:ajlouissemanabat0@gmail.com"
                className="hover:text-neutral-900 break-all"
              >
                ajlouissemanabat0@gmail.com
              </a>
            </li>
            <li className="text-neutral-500">San Fernando, Philippines</li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-500">
            Follow
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href="https://www.facebook.com/ShutterupStudios08"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-900"
              >
                Facebook
              </a>
            </li>
            <li className="text-neutral-400">
              Instagram (coming soon)
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-start justify-between gap-2 border-t border-neutral-300 px-4 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} Shutter UP Studios by AJ Manabat. All
          rights reserved.
        </p>
        <p>
          Powered by{" "}
          <a
            href="https://genxcript.website"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline"
          >
            GenXcript
          </a>
        </p>
      </div>
    </footer>
  );
}
