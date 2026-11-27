import FloatingFoods from "../components/FloatingFoods";

export default function About() {
  return (
    <div className="relative">
      <FloatingFoods variant="about" />
      <div className="container-page relative max-w-3xl py-12">
        <h1 className="text-3xl font-semibold sm:text-4xl">About NutriVision AI</h1>
        <p className="mt-4 text-lg leading-relaxed text-cocoa">
          NutriVision AI combines image classification with a nutrition lookup. A trained EfficientNetB0 model recognizes the dish in your photo, and the app then looks up typical nutrition values and suggests related foods.
        </p>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-cocoa">
          <section>
            <h2 className="text-xl font-semibold">How it works</h2>
            <p className="mt-2">The image is sent to a FastAPI backend, resized to 224 &times; 224 and passed to the Keras model, which returns a probability for each of its 101 classes. The top five are shown with their confidence. Nutrition comes from a bundled reference table, or from USDA FoodData Central when the host has configured an API key.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">What it can and can&rsquo;t do</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>It recognizes the 101 dishes of the Food-101 dataset. Dishes outside that list can be misidentified, sometimes with high confidence.</li>
              <li>It cannot measure portion size from a photo, so every serving is an estimate you can adjust.</li>
              <li>Nutrition values are approximate averages. Recipes, brands and cooking methods change the real numbers.</li>
              <li>Indian dishes such as dosa or biryani appear as recommendations and in the nutrition browser, but the classifier itself does not identify them.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-semibold">Privacy</h2>
            <p className="mt-2">Photos are processed in memory by the backend and are not saved. Nothing is sent to third-party image services.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
