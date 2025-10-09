import { Check, X } from "lucide-react";

const ProsCons = ({ pros, cons }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      {/* Pros Column */}
      <div className="space-y-3">
        <h4 className="font-sans font-semibold text-lg text-green-700">Pros</h4>
        <ul className="space-y-2">
          {pros.map((pro, i) => (
            <li key={i} className="flex items-start">
              <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Cons Column */}
      <div className="space-y-3">
        <h4 className="font-sans font-semibold text-lg text-red-700">Cons</h4>
        <ul className="space-y-2">
          {cons.map((con, i) => (
            <li key={i} className="flex items-start">
              <X className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-1" />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProsCons;