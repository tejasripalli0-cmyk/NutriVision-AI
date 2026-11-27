import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-ivory">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5"><Logo size={26} /><span className="font-display text-lg font-semibold">NutriVision AI</span></div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-cocoa">
            Food image recognition with a trained EfficientNet model, paired with a nutrition lookup and recommendation engine.
          </p>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-cocoa">
            <li><Link className="hover:text-terracotta" to="/analyze">Analyze Food</Link></li>
            <li><Link className="hover:text-terracotta" to="/insights">Nutrition Insights</Link></li>
            <li><Link className="hover:text-terracotta" to="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-sm font-semibold">Project</h3>
          <p className="mt-3 text-sm leading-relaxed text-cocoa">
            Built with React, FastAPI and TensorFlow/Keras. The classifier is trained on the Food-101 dataset (101 dish categories).
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-4 text-xs leading-relaxed text-cocoa">
          Disclaimer: nutrition values are estimates for an assumed serving size and are not a substitute for professional dietary or medical advice. Predictions can be wrong; always check the result against what you are actually eating.
        </p>
      </div>
    </footer>
  );
}
