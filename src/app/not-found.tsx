import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="container-wide">
        <div className="poster-masthead notfound-masthead">
          <span>Error 404 · unresolved route</span>
          <span>MADHU//OS — editorial layer</span>
          <span>Signal lost</span>
        </div>

        <div className="notfound-grid">
          <div>
            <p className="eyebrow">Nothing at this address</p>
            <h1 className="display-xl notfound-title">
              Wrong
              <br />
              turn.
            </h1>
            <p className="editorial notfound-lede">
              The page you asked for does not exist — or it moved while you were
              reading. The work is still where it should be.
            </p>
            <div className="poster-actions notfound-actions">
              <Link href="/" className="link-underline">
                <ArrowLeft size={13} aria-hidden="true" />
                Return home
              </Link>
              <Link href="/work" className="link-underline muted">
                See the work
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="notfound-code" aria-hidden="true">
            404
          </p>
        </div>
      </div>
    </main>
  );
}
