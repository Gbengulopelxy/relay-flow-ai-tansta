import { useState } from "react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reviews } from "@/components/Reviews";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/lib/router-compat";
import { Calculator, Star, TrendingUp, Users, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Slider } from "@/components/ui/slider";

const RevenueCalculator = () => {
  const [currency, setCurrency] = useState("£");
  const [missedEnquiries, setMissedEnquiries] = useState(5);
  const [jobValue, setJobValue] = useState(500);
  const [bookingRate, setBookingRate] = useState(20);

  const monthlySaved = missedEnquiries * 4 * jobValue * (bookingRate / 100);
  const yearlySaved = missedEnquiries * 52 * jobValue * (bookingRate / 100);

  // Review Calculator State
  const [currentRating, setCurrentRating] = useState("");
  const [desiredRating, setDesiredRating] = useState("");
  const [currentReviews, setCurrentReviews] = useState("");
  const [reviewResults, setReviewResults] = useState<{
    needed: number;
    displayRating: number;
    found: boolean;
  } | null>(null);
  const [reviewError, setReviewError] = useState("");

  // Lead Reactivator Calculator State
  const [lrCurrency, setLrCurrency] = useState("£");
  const [databaseSize, setDatabaseSize] = useState("");
  const [reactivationRate, setReactivationRate] = useState("5");
  const [lrAverageClientValue, setLrAverageClientValue] = useState("");
  const [lrResults, setLrResults] = useState<{
    reactivatedLeads: number;
    potentialRevenue: number;
  } | null>(null);

  const calculateReviews = () => {
    setReviewError("");
    const current = parseFloat(currentRating);
    const desiredDisplay = parseFloat(desiredRating);
    const reviews = parseInt(currentReviews);

    if (isNaN(current) || current < 1 || current > 4.9) {
      setReviewError("Current rating must be between 1.0 and 4.9");
      return;
    }
    if (isNaN(reviews) || reviews < 0) {
      setReviewError("Please enter a valid number of reviews");
      return;
    }
    if (isNaN(desiredDisplay) || desiredDisplay < 3 || desiredDisplay > 5) {
      setReviewError("Desired rating must be between 3.0 and 5.0");
      return;
    }
    if (desiredDisplay - current < 0.09) {
      setReviewError(
        "Desired rating must be greater than current rating by at least 0.1",
      );
      return;
    }

    let desired = desiredDisplay > 4.95 ? 4.95 : desiredDisplay;

    const currentTotal = current * reviews;
    let newReviews = 1;
    let found = false;

    while (!found && newReviews <= 1000) {
      const newRating =
        (currentTotal + 5 * newReviews) / (reviews + newReviews);
      if (newRating >= desired) {
        found = true;
      } else {
        newReviews++;
      }
    }

    setReviewResults({
      needed: newReviews,
      displayRating: desiredDisplay,
      found,
    });
  };

  const calculateLeadReactivation = () => {
    const leads = parseFloat(databaseSize) || 0;
    const rate = parseFloat(reactivationRate) || 0;
    const value = parseFloat(lrAverageClientValue) || 0;

    const reactivatedLeads = Math.round(leads * (rate / 100));
    const potentialRevenue = reactivatedLeads * value;

    setLrResults({ reactivatedLeads, potentialRevenue });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Business Revenue & ROI Calculator | RelayFlow AI"
        description="Calculate how much revenue you are leaving on the table from missed calls and see the ROI of automation."
        canonicalUrl="https://relayflowai.net/revenue-calculator"
      />
      <Navbar />
      <Reviews />

      <main className="flex-grow py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-4">
              <Calculator className="w-10 h-10 text-primary" />
              Calculate How Much You Can Save
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See exactly how much revenue you can rescue every month.
            </p>
          </div>

          <Card className="shadow-xl border-primary/10 overflow-hidden rounded-2xl mb-20">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 space-y-10 bg-white">
                  <div className="flex justify-between items-center mb-2">
                    <Label className="text-xl font-bold text-gray-900">
                      Variables
                    </Label>
                    <select
                      id="currency"
                      className="flex h-10 w-32 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                    >
                      <option value="£">Pounds (£)</option>
                      <option value="$">Dollars ($)</option>
                    </select>
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Label className="text-lg font-medium text-gray-700">
                        Missed Enquiries per Week
                      </Label>
                      <span className="text-2xl font-bold text-primary">
                        {missedEnquiries}
                      </span>
                    </div>
                    <Slider
                      value={[missedEnquiries]}
                      onValueChange={(val) => setMissedEnquiries(val[0])}
                      max={50}
                      step={1}
                      className="py-2"
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Label className="text-lg font-medium text-gray-700">
                        Average Job Value
                      </Label>
                      <span className="text-2xl font-bold text-primary">
                        {currency}
                        {jobValue.toLocaleString()}
                      </span>
                    </div>
                    <Slider
                      value={[jobValue]}
                      onValueChange={(val) => setJobValue(val[0])}
                      max={5000}
                      step={50}
                      className="py-2"
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Label className="text-lg font-medium text-gray-700">
                        Booking Rate
                      </Label>
                      <span className="text-2xl font-bold text-primary">
                        {bookingRate}%
                      </span>
                    </div>
                    <Slider
                      value={[bookingRate]}
                      onValueChange={(val) => setBookingRate(val[0])}
                      max={100}
                      step={1}
                      className="py-2"
                    />
                  </div>
                </div>

                <div className="bg-primary/5 p-8 lg:p-12 flex flex-col justify-center space-y-10 border-t lg:border-t-0 lg:border-l border-primary/10 relative">
                  <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                      Revenue Saved (Monthly)
                    </p>
                    <p className="text-5xl lg:text-6xl font-bold text-green-600">
                      {currency}
                      {monthlySaved.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                  <div className="w-3/4 mx-auto h-px bg-primary/10"></div>
                  <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                      Revenue Saved (Yearly)
                    </p>
                    <p className="text-5xl lg:text-6xl font-bold text-green-600">
                      {currency}
                      {yearlySaved.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                  <p className="text-center text-gray-500 text-sm italic mt-4">
                    * This is money you could be adding to your bottom line
                    right now.
                  </p>

                  <div className="mt-8 text-center pt-6 border-t border-primary/10">
                    <p className="text-gray-700 mb-4 font-medium">
                      Ready to stop missing these calls?
                    </p>
                    <Button
                      asChild
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-white shadow-md"
                    >
                      <Link to="/contact">Book a Strategy Call</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Google Review Calculator Section */}
          <div className="mt-32 mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-4">
              <Star className="w-10 h-10 text-primary" />
              Google Review Calculator
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find out exactly how many 5-star reviews you need to reach your
              target rating and dominate local search.
            </p>
          </div>

          <Card className="shadow-xl border-primary/10 overflow-hidden rounded-2xl mb-20">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 space-y-6 bg-white">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="currentRating">
                        Current Google Rating
                      </Label>
                      <Tooltip>
                        <TooltipTrigger type="button" className="cursor-help">
                          <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>
                            Your business's current average star rating on
                            Google.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div className="relative">
                      <Star className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="currentRating"
                        type="number"
                        step="0.01"
                        placeholder="e.g. 4.2"
                        className="pl-10"
                        value={currentRating}
                        onChange={(e) => setCurrentRating(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="desiredRating">
                        Desired Google Rating
                      </Label>
                      <Tooltip>
                        <TooltipTrigger type="button" className="cursor-help">
                          <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>
                            The star rating you want to achieve. Note: Google
                            treats 4.95 and above as a 5-star rating.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <div className="relative">
                      <Star className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="desiredRating"
                        type="number"
                        step="0.01"
                        placeholder="e.g. 4.8"
                        className="pl-10"
                        value={desiredRating}
                        onChange={(e) => setDesiredRating(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="currentReviews">
                        Current Number of Reviews
                      </Label>
                      <Tooltip>
                        <TooltipTrigger type="button" className="cursor-help">
                          <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>
                            The total number of reviews your business currently
                            has on Google.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="currentReviews"
                      type="number"
                      placeholder="e.g. 45"
                      value={currentReviews}
                      onChange={(e) => setCurrentReviews(e.target.value)}
                    />
                  </div>

                  {reviewError && (
                    <p className="text-sm text-destructive font-medium">
                      {reviewError}
                    </p>
                  )}

                  <Button
                    className="w-full text-lg h-12 mt-4"
                    onClick={calculateReviews}
                  >
                    Calculate Required Reviews
                  </Button>
                </div>

                <div className="bg-primary/5 p-8 lg:p-12 flex flex-col justify-center space-y-8 border-t lg:border-t-0 lg:border-l border-primary/10">
                  {reviewResults ? (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          Your Target: {reviewResults.displayRating.toFixed(2)}{" "}
                          Stars
                        </h3>
                        {reviewResults.found ? (
                          <>
                            <p className="text-gray-600 mb-4">
                              To achieve this rating, you need a minimum of:
                            </p>
                            <div className="bg-white p-6 rounded-xl border border-primary/20 shadow-sm text-center">
                              <span className="text-5xl font-bold text-primary block mb-2">
                                {reviewResults.needed}
                              </span>
                              <span className="text-lg font-medium text-gray-700">
                                New 5-Star Reviews
                              </span>
                            </div>
                            {reviewResults.displayRating >= 4.95 && (
                              <p className="mt-4 text-sm text-primary/80 bg-primary/10 p-3 rounded-lg">
                                Note: Google treats any rating of 4.95 and above
                                as a 5. You only need to aim for 4.95!
                              </p>
                            )}
                          </>
                        ) : (
                          <div className="bg-white p-6 rounded-xl border border-destructive/20 shadow-sm text-center">
                            <p className="text-lg font-medium text-destructive mb-2">
                              Goal Too High
                            </p>
                            <p className="text-gray-600">
                              It would require more than 1,000 perfect reviews
                              to achieve this rating. Consider setting a more
                              realistic goal.
                            </p>
                          </div>
                        )}
                      </div>

                      {reviewResults.found && (
                        <div className="pt-2 border-t border-primary/10">
                          <p className="text-gray-700 mb-4 font-medium">
                            Want to automate getting these 5-star reviews?
                          </p>
                          <Button
                            asChild
                            size="lg"
                            className="w-full bg-primary hover:bg-primary/90 text-white shadow-md mb-4"
                          >
                            <Link to="/contact">
                              Contact Us to Boost Your Rating
                            </Link>
                          </Button>
                        </div>
                      )}

                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => setReviewResults(null)}
                      >
                        Reset Calculator
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500 space-y-4">
                      <Star className="w-16 h-16 mx-auto text-gray-300" />
                      <p className="text-lg">
                        Enter your current stats to see how many 5-star reviews
                        you need to reach your goal.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lead Reactivator Calculator Section */}
          <div className="mt-32 mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 flex items-center justify-center gap-4">
              <Users className="w-10 h-10 text-primary" />
              Lead Reactivator Calculator
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover how much hidden revenue is sitting in your old, inactive
              database.
            </p>
          </div>

          <Card className="shadow-xl border-primary/10 overflow-hidden rounded-2xl mb-20">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 space-y-6 bg-white">
                  <div className="space-y-2">
                    <Label htmlFor="lrCurrency">Currency</Label>
                    <select
                      id="lrCurrency"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      value={lrCurrency}
                      onChange={(e) => setLrCurrency(e.target.value)}
                    >
                      <option value="$">Dollars ($)</option>
                      <option value="£">Pounds (£)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="databaseSize">
                        Number of Old Leads in Database
                      </Label>
                      <Tooltip>
                        <TooltipTrigger type="button" className="cursor-help">
                          <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>
                            The total number of past clients or leads in your
                            system that haven't purchased from you recently.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="databaseSize"
                      type="number"
                      placeholder="e.g. 1000"
                      value={databaseSize}
                      onChange={(e) => setDatabaseSize(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="reactivationRate">
                        Expected Reactivation Rate (%)
                      </Label>
                      <Tooltip>
                        <TooltipTrigger type="button" className="cursor-help">
                          <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>
                            Industry average reactivation rates typically range
                            from 2% to 10%, depending on the age of the leads
                            and the offer provided. A conservative estimate is
                            5%.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="reactivationRate"
                      type="number"
                      placeholder="e.g. 5"
                      value={reactivationRate}
                      onChange={(e) => setReactivationRate(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="lrAverageClientValue">
                        Average Client Value
                      </Label>
                      <Tooltip>
                        <TooltipTrigger type="button" className="cursor-help">
                          <Info className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">
                          <p>
                            The average amount of revenue a single client brings
                            to your business.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                    <Input
                      id="lrAverageClientValue"
                      type="number"
                      placeholder="e.g. 500"
                      value={lrAverageClientValue}
                      onChange={(e) => setLrAverageClientValue(e.target.value)}
                    />
                  </div>

                  <Button
                    className="w-full text-lg h-12 mt-4"
                    onClick={calculateLeadReactivation}
                  >
                    Calculate Hidden Revenue
                  </Button>
                </div>

                <div className="bg-primary/5 p-8 lg:p-12 flex flex-col justify-center space-y-10 border-t lg:border-t-0 lg:border-l border-primary/10">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                      Potential Reactivated Leads
                    </p>
                    <p className="text-4xl font-bold text-gray-900">
                      {lrResults
                        ? lrResults.reactivatedLeads.toLocaleString()
                        : "0"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                      Hidden Revenue Found
                    </p>
                    <p className="text-5xl font-bold text-green-600">
                      {lrResults
                        ? `${lrCurrency}${lrResults.potentialRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : `${lrCurrency}0.00`}
                    </p>
                  </div>

                  {lrResults && lrResults.potentialRevenue > 0 && (
                    <div className="pt-6 border-t border-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <p className="text-gray-700 mb-4 font-medium">
                        Ready to claim this lost revenue?
                      </p>
                      <Button
                        asChild
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-white shadow-md"
                      >
                        <Link to="/contact">
                          Contact Us to Start Reactivating
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action Section */}
          <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-primary/10 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Turn Your Reputation Into Revenue
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mb-10 text-left">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg">Automate Reviews</h3>
                <p className="text-gray-600 text-sm">
                  Our system automatically requests reviews from happy customers
                  right after they buy.
                </p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg">Build Trust</h3>
                <p className="text-gray-600 text-sm">
                  More 5-star reviews means more trust. Become the obvious
                  choice in your local market.
                </p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg">Increase Sales</h3>
                <p className="text-gray-600 text-sm">
                  Higher ratings directly translate to more calls, more foot
                  traffic, and higher revenue.
                </p>
              </div>
            </div>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
              Ready to stop leaving money on the table and start dominating your
              local market with a 5-star reputation?
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Link to="/contact">Book a free consultation</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default RevenueCalculator;
