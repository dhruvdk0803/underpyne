import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Footer = () => {
  return (
    <footer className="bg-structured-slate border-t border-border-divider">
      <div className="container px-4 mx-auto">
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="text-xl font-bold tracking-tighter text-primary-text">UNDERPYNE</h3>
            <p className="mt-2 text-muted-text">Infrastructure for Scale.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
            <div>
              <h4 className="font-semibold text-primary-text">Model</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-muted-text hover:text-primary-text">Capabilities</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text">Process</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text">Snapshot</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-text">Company</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-muted-text hover:text-primary-text">About</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text">Careers</a></li>
                <li><a href="#" className="text-muted-text hover:text-primary-text">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2">
              <h4 className="font-semibold text-primary-text">Stay Updated</h4>
              <p className="mt-2 text-sm text-muted-text">Get insights on scaling agency operations.</p>
              <div className="flex gap-2 mt-4">
                <Input type="email" placeholder="Enter your email" className="bg-infra-black border-border-divider h-10" />
                <Button size="sm" className="font-semibold text-white bg-cta-gradient hover:opacity-90 transition-opacity h-10">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between py-6 border-t sm:flex-row border-border-divider">
          <p className="text-sm text-muted-text">&copy; {new Date().getFullYear()} Underpyne. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="text-sm text-muted-text hover:text-primary-text">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-text hover:text-primary-text">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};