"use client";
import Image from "next/image";


                            // --------------Services Data----------------

const SERVICES_DATA = [
  {
    title: "Worktop & Tile Removal",
    href: "/services/worktop-tile-removal",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1777217769168-WhatsApp_Image_2026-04-26_at_4.33.39_PM.jpeg",
  },
  {
    title: "Tiles Supplier",
    href: "/services/tiles-supplier",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1774256673768-tiles.jpg",
  },
  {
    title: "Sinks",
    href: "/services/sinks",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1773998143717-Sinks.jpg",
  },
  {
    title: "Engineered Stone Installation",
    href: "/services/engineered-stone-installation",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758780894298-Engineered_Stone_Img.png",
  },
  {
    title: "Natural Stone Installation",
    href: "/services/natural-stone-installation",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758784183403-granite_countertops_1.png",
  },
  {
    title: "Stone Slab Supplier",
    href: "/services/stone-slab-supplier",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1777131845414-WhatsApp_Image_2026-04-25_at_16.41.31.jpeg",
  },
  {
    title: "Stone Slab & Worktop Transport",
    href: "/services/stone-slab-worktop-transport",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1777211886671-WhatsApp_Image_2026-04-26_at_2.51.11_PM.jpeg",
  },
  {
    title: "Stone Repairs",
    href: "/services/stone-repairs",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1774343688560-Stonerepair2.jpg",
  },
  {
    title: "Cladding",
    href: "/services/cladding-4171",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758018043377-Image-min.png",
  },
  {
    title: "Digital Template & Measurment Service",
    href: "/services/digital-template-measurment-service",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1777217505914-WhatsApp_Image_2026-04-26_at_4.29.11_PM.jpeg",
  },
  {
    title: "Flooring",
    href: "/services/flooring-3400",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758011328008-Image.png",
  },
  {
    title: "Fire Place Surrounds",
    href: "/services/fire-place-surrounds",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1777212707461-WhatsApp_Image_2026-04-26_at_3.11.13_PM.jpeg",
  },
  {
    title: "Driveways",
    href: "/services/driveways-4484",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758018171712-Image-min.png",
  },
  {
    title: "Kitchen Installation",
    href: "/services/kitchen-installation-7868",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758012442626-Image-min.png",
  },
  {
    title: "Dry Stone Walling",
    href: "/services/dry-stone-walling-3739",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1776435647325-Dry_stone_Walling.jpg",
  },
  {
    title: "KBB Design",
    href: "/services/kbb-design",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758010656121-Image.png",
  },
  {
    title: "Tiling Services",
    href: "/services/tiling-services",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758018384413-Image-min.png",
  },
  {
    title: "Worktops, Table Tops & Wall Cladding",
    href: "/services/worktops-table-tops-wall-cladding",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758012690550-Image-min.png",
  },
  {
    title: "Stone / Slate Tiling",
    href: "/services/stone-slate-tiling-4340",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758016932949-Image-min.png",
  },
  {
    title: "Kitchens",
    href: "/services/kitchens-3932",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758013663642-Image-min.png",
  },
  {
    title: "Interior Decorating",
    href: "/services/interior-decorating-6815",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758011901690-Image.png",
  },
  {
    title: "External Wall Insulation",
    href: "/services/external-wall-insulation-6424",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758018285796-Image-min.png",
  },
  {
    title: "Roofing",
    href: "/services/roofing",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1777213402713-WhatsApp_Image_2026-04-26_at_3.22.16_PM.jpeg",
  },
  {
    title: "Monuments",
    href: "/services/monuments",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/177051885814-WhatsApp_Image_2026-04-24_at_18.30.24.jpeg",
  },
  {
    title: "Internal Wall Insulation",
    href: "/services/internal-wall-insulation-2247",
    image: "https://d2iyhd3v3rvz2k.cloudfront.net/category/images/1758012126405-Image-min.png",
  },
];

export default function Services() {
  return (
    <section className="w-full py-12 overflow-hidden bg-white">


                            {/* --------------Services Header---------------- */}

      <div className="transition-all duration-700 ease-out opacity-100 translate-y-0 text-center mb-10 px-4">
        <span className="text-xs md:text-sm font-semibold text-[#1F5CAC] uppercase tracking-wide mb-2 block">
          GET ANY HOME REPAIR DONE
        </span>
        <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
          Looking For A Service?
        </h2>
        <span className="text-sm md:text-base text-gray-500 max-w-3xl mx-auto block">
          From a dripping tap to a full loft conversion find the right{" "}
          <a href="/trader-list" className="text-[#1F5CAC] hover:underline" target="_blank" rel="noopener noreferrer">
            verified tradesperson
          </a>{" "}
          for any job.
        </span>
      </div>


                            {/* --------------Content Section---------------- */}

      <div className="transition-all duration-700 ease-out opacity-100 translate-y-0">
        <div className="relative w-full overflow-hidden marquee-container py-2">
          <div className="absolute left-0 top-0 bottom-0 w-4 md:w-20 bg-white z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-4 md:w-20 bg-white z-10 pointer-events-none" />
          <div className="flex gap-5 w-max animate-marquee pl-4 md:pl-10">
            {[...SERVICES_DATA, ...SERVICES_DATA].map((service, index) => (
              <a
                key={index}
                href={service.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center min-w-[120px] md:min-w-[140px] group cursor-pointer"
              >
                <div className="w-[160px] h-[160px] lg:w-[180px] lg:h-[180px] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 bg-white">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={230}
                    height={230}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                </div>
                <span className="mt-3 text-xs md:text-base font-medium text-gray-700 group-hover:text-[#1F5CAC] text-center max-w-[140px] leading-tight transition-colors">
                  {service.title}
                </span>
              </a>
            ))}
          </div>
        </div>

                                    {/* --------------View All Button---------------- */}

        <div className="flex justify-center mt-8">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="/services"
            className="px-8 py-2.5 bg-[#1F5CAC] hover:bg-[#184B8C] text-white shadow-md font-medium text-[14px] cursor-pointer rounded-full transition-all"
          >
            View All Services
          </a>
        </div>
      </div>
    </section>
  );
}