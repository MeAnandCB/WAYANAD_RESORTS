import ExploreList from "@/components/explore/ExploreList";

export const metadata = {
  title: "വയനാട് കാണാം · Explore Wayanad",
  description: "വയനാട്ടിലെ വിനോദസഞ്ചാര കേന്ദ്രങ്ങൾ, അവയുടെ പ്രത്യേകതകളും കഥകളും. Tourist places in Wayanad and the stories behind them.",
  openGraph: { images: ["/images/explore/chembra-peak-1.jpg"] },
};

export default function Explore() {
  return <ExploreList />;
}
