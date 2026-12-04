import React from 'react';
import { Bus, Calendar, Clock, MapPin, Navigation, TrainFront } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  AlponaCorner,
  AlponaMandala,
  BoronKuloMotif,
  BorToporMotif,
  BouMukutMotif,
  MangalPradip,
  OrnamentalDivider,
  PaanSupariMotif,
  ShankhaPalaMotif,
  ToporWeddingCrest,
  ZariBorderStrip,
} from './BengaliMotifs';

const BookletFrame: React.FC<{
  children: React.ReactNode;
  footerLeft: string;
  footerRight: string;
}> = ({ children, footerLeft, footerRight }) => (
  <div className="a4-booklet-sheet p-[8mm] bg-[#EFE0BD]">
    <div className="relative w-full h-full bg-[#FDF7E9] border-[2.5px] border-[#C89F45] rounded-[2px] flex flex-col justify-between overflow-hidden">
      {/* Double Royal Maroon & Gold Zari Borders */}
      <div className="pointer-events-none absolute inset-[3mm] border-[1.2px] border-[#5C0B1C]/65 rounded-[1px]" />
      <div className="pointer-events-none absolute inset-[4.5mm] border border-[#C89F45]/75 rounded-[1px]" />

      {/* Four Corner Alponas */}
      <AlponaCorner
        position="tl"
        className="pointer-events-none absolute top-[3.5mm] left-[3.5mm] w-[14mm] h-[14mm] text-[#B88C2E]"
      />
      <AlponaCorner
        position="tr"
        className="pointer-events-none absolute top-[3.5mm] right-[3.5mm] w-[14mm] h-[14mm] text-[#B88C2E]"
      />
      <AlponaCorner
        position="bl"
        className="pointer-events-none absolute bottom-[3.5mm] left-[3.5mm] w-[14mm] h-[14mm] text-[#B88C2E]"
      />
      <AlponaCorner
        position="br"
        className="pointer-events-none absolute bottom-[3.5mm] right-[3.5mm] w-[14mm] h-[14mm] text-[#B88C2E]"
      />

      {/* Centered Alpona Mandala Watermark */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]">
        <AlponaMandala className="w-[125mm] h-[125mm] text-[#9A6F21]" />
      </div>

      {/* Page Body */}
      <div className="relative z-10 flex-1 flex flex-col px-[10.5mm] pt-[9.5mm] pb-[5mm]">
        {children}
      </div>

      {/* Page Footer */}
      <div className="relative z-10 px-[11.5mm] pb-[5.5mm] flex items-center justify-between text-[8.5pt] text-[#6D1025]/80">
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>
    </div>
  </div>
);

export const PdfBooklet: React.FC = () => {
  return (
    <div className="bg-[#EFE0BD] min-h-screen flex flex-col items-center">
      {/* ============================================================
          A4 PAGE 1 — ENTIRELY BENGALI TWO-COLUMN INVITATION
         ============================================================ */}
      <BookletFrame footerLeft={INVITATION_DATA.invocation} footerRight="১ / ২">
        {/* Top Ceremonial Maroon & Zari Banner */}
        <div className="relative rounded-[2px] bg-[#550A1B] border-[1.5px] border-[#D4AF5A] px-[8mm] py-[4.2mm] text-center overflow-hidden">
          <ZariBorderStrip className="pointer-events-none absolute top-[1mm] inset-x-[3mm] h-[3mm] text-[#E5C36C]/75" />
          <ZariBorderStrip className="pointer-events-none absolute bottom-[1mm] inset-x-[3mm] h-[3mm] text-[#E5C36C]/75" />

          <p className="relative z-10 mt-[1.2mm] text-[11pt] font-semibold text-[#FFF2CE] tracking-wide">
            {INVITATION_DATA.invocation}
          </p>

          <div className="relative z-10 flex items-center justify-center gap-[5mm] my-[1mm]">
            <BoronKuloMotif className="w-[15mm] h-[12mm]" />
            <ShankhaPalaMotif className="w-[30mm] h-[13mm]" />
            <PaanSupariMotif className="w-[15mm] h-[10.5mm]" />
          </div>

          <h1 className="relative z-10 mb-[1.2mm] text-[21pt] font-bold text-[#E8C872] leading-tight">
            {INVITATION_DATA.title}
          </h1>
        </div>

        {/* Two-Column Bengali Layout */}
        <div className="mt-[4.5mm] flex-1 grid grid-cols-12 gap-[5mm] items-stretch">
          {/* LEFT COLUMN — Invitation Letter & Closing */}
          <div className="col-span-7 bg-[#F8EED6] border-[1.5px] border-[#C89F45] rounded-[2px] px-[6mm] py-[5.5mm] flex flex-col justify-between">
            <div>
              <ZariBorderStrip className="w-full h-[3mm] text-[#C89F45]/65 mb-[3mm]" />

              <h2 className="text-[13.5pt] font-bold text-[#5C0B1C] mb-[3.2mm]">
                {INVITATION_DATA.page1.greeting}
              </h2>

              <div className="space-y-[3.4mm] text-[10.8pt] leading-[1.74] text-[#2C1015] text-justify">
                {INVITATION_DATA.page1.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-[4mm]">
              <OrnamentalDivider variant="maroon" className="w-[54mm] mx-auto mb-[3.5mm]" />

              <div className="grid grid-cols-2 gap-[3.5mm] text-center">
                <div className="bg-[#FFF8E6] border border-[#C89F45] rounded-[2px] px-[3mm] py-[3mm]">
                  <p className="text-[9.2pt] font-semibold text-[#741227]">
                    {INVITATION_DATA.page1.closing.wellWisherLabel}
                  </p>
                  <p className="mt-[0.8mm] text-[12pt] font-bold text-[#4A0817]">
                    {INVITATION_DATA.page1.closing.wellWisherName}
                  </p>
                  <p className="mt-[0.4mm] text-[9pt] text-[#5C3A40]">
                    {INVITATION_DATA.page1.closing.wellWisherRelation}
                  </p>
                </div>

                <div className="bg-[#FFF8E6] border border-[#C89F45] rounded-[2px] px-[3mm] py-[3mm] flex flex-col justify-center">
                  <p className="text-[9.2pt] font-semibold text-[#741227]">
                    {INVITATION_DATA.page1.closing.hostsLabel}
                  </p>
                  <p className="mt-[0.8mm] text-[12pt] font-bold text-[#4A0817]">
                    {INVITATION_DATA.page1.closing.hostsName}
                  </p>
                </div>
              </div>

              <ZariBorderStrip className="w-full h-[3mm] text-[#C89F45]/65 mt-[3.5mm]" />
            </div>
          </div>

          {/* RIGHT COLUMN — Family Details Ornamental Frame */}
          <div className="col-span-5 relative bg-[#F8EED6] border-[1.8px] border-[#C89F45] rounded-[2px] px-[4.5mm] py-[4.5mm] flex flex-col justify-between">
            <div className="pointer-events-none absolute inset-[1.4mm] border border-[#741227]/20 rounded-[1px]" />

            <div className="relative z-10">
              <div className="text-center mb-[2.5mm]">
                <div className="flex justify-center">
                  <ToporWeddingCrest className="w-[28mm] h-[12.5mm]" />
                </div>
                <h2 className="text-[14pt] font-bold text-[#5C0B1C] mt-[0.5mm]">
                  {INVITATION_DATA.page1.coupleSectionTitle}
                </h2>
                <OrnamentalDivider variant="maroon" className="w-[36mm] mx-auto mt-[0.8mm]" />
              </div>

              {/* Groom Card */}
              <div className="bg-[#FFF9EC] border border-[#C89F45]/80 rounded-[2px] px-[3.8mm] py-[3.2mm]">
                <div className="flex items-center justify-center gap-[2mm] mb-[1.2mm]">
                  <BorToporMotif className="w-[9.5mm] h-[9.5mm]" />
                  <div className="text-center">
                    <p className="text-[8.8pt] font-bold text-[#741227]">
                      {INVITATION_DATA.page1.groom.roleLabel}
                    </p>
                    <h3 className="text-[11.2pt] font-bold text-[#4A0817]">
                      {INVITATION_DATA.page1.groom.name}
                    </h3>
                  </div>
                </div>
                <p className="text-center text-[9.4pt] font-medium text-[#683B43] pb-[1.8mm] mb-[2mm] border-b border-[#C89F45]/50">
                  {INVITATION_DATA.page1.groom.residence}
                </p>

                <dl className="space-y-[1.4mm] text-[9.6pt] leading-[1.45]">
                  {INVITATION_DATA.page1.groom.family.map((member, idx) => (
                    <div
                      key={idx}
                      className="flex items-baseline justify-between gap-1.5 border-b border-[#C89F45]/25 pb-[1mm] last:border-b-0 last:pb-0"
                    >
                      <dt className="font-semibold text-[#6D1025] shrink-0">
                        {member.relation} —
                      </dt>
                      <dd className="text-right font-medium text-[#2C1015]">
                        {member.name}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="my-[2.4mm]">
                <OrnamentalDivider className="w-[34mm] mx-auto opacity-80" />
              </div>

              {/* Bride Card */}
              <div className="bg-[#FFF9EC] border border-[#C89F45]/80 rounded-[2px] px-[3.8mm] py-[3.2mm]">
                <div className="flex items-center justify-center gap-[2mm] mb-[1.2mm]">
                  <BouMukutMotif className="w-[9.5mm] h-[9.5mm]" />
                  <div className="text-center">
                    <p className="text-[8.8pt] font-bold text-[#741227]">
                      {INVITATION_DATA.page1.bride.roleLabel}
                    </p>
                    <h3 className="text-[11.2pt] font-bold text-[#4A0817]">
                      {INVITATION_DATA.page1.bride.name}
                    </h3>
                  </div>
                </div>
                <p className="text-center text-[9.4pt] font-medium text-[#683B43] pb-[1.8mm] mb-[2mm] border-b border-[#C89F45]/50">
                  {INVITATION_DATA.page1.bride.residence}
                </p>

                <dl className="space-y-[1.6mm] text-[9.6pt] leading-[1.48]">
                  {INVITATION_DATA.page1.bride.family.map((member, idx) => (
                    <div
                      key={idx}
                      className="flex items-baseline justify-between gap-1.5 border-b border-[#C89F45]/25 pb-[1mm] last:border-b-0 last:pb-0"
                    >
                      <dt className="font-semibold text-[#6D1025] shrink-0">
                        {member.relation} —
                      </dt>
                      <dd className="text-right font-medium text-[#2C1015]">
                        {member.name}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="relative z-10 flex justify-center mt-[2mm]">
              <PaanSupariMotif className="w-[15mm] h-[10mm] opacity-90" />
            </div>
          </div>
        </div>
      </BookletFrame>

      {/* ============================================================
          A4 PAGE 2 — ENTIRELY ENGLISH EVENT & TRAVEL INFORMATION
         ============================================================ */}
      <BookletFrame
        footerLeft="Bodhuboron & Reception Invitation"
        footerRight="Page 2 of 2"
      >
        {/* Top Royal Maroon & Gold Banner */}
        <div className="relative rounded-[2px] bg-[#550A1B] border-[1.5px] border-[#D4AF5A] px-[8mm] py-[3.8mm] text-center overflow-hidden">
          <ZariBorderStrip className="pointer-events-none absolute top-[0.8mm] inset-x-[3mm] h-[2.8mm] text-[#E5C36C]/75" />
          <ZariBorderStrip className="pointer-events-none absolute bottom-[0.8mm] inset-x-[3mm] h-[2.8mm] text-[#E5C36C]/75" />

          <div className="relative z-10 my-[0.5mm]">
            <div className="flex justify-center mb-[0.6mm]">
              <MangalPradip className="w-[11mm] h-[11mm]" />
            </div>
            <h2 className="font-english-display text-[16pt] font-bold tracking-[0.14em] text-[#E8C872]">
              {INVITATION_DATA.page2.title}
            </h2>
            <OrnamentalDivider className="w-[58mm] mx-auto my-[1.2mm] opacity-90" />

            <div className="grid grid-cols-2 gap-[4.5mm] max-w-[126mm] mx-auto mt-[1.8mm]">
              <div className="bg-[#380410] border border-[#D4AF5A]/65 rounded-[2px] py-[1.8mm] px-[4mm]">
                <p className="font-english-display text-[7.5pt] tracking-[0.2em] text-[#E5C36C]">
                  {INVITATION_DATA.page2.groomLabel}
                </p>
                <p className="font-english-serif text-[14.2pt] font-bold text-[#FFF5D6]">
                  {INVITATION_DATA.page2.groomName}
                </p>
              </div>
              <div className="bg-[#380410] border border-[#D4AF5A]/65 rounded-[2px] py-[1.8mm] px-[4mm]">
                <p className="font-english-display text-[7.5pt] tracking-[0.2em] text-[#E5C36C]">
                  {INVITATION_DATA.page2.brideLabel}
                </p>
                <p className="font-english-serif text-[14.2pt] font-bold text-[#FFF5D6]">
                  {INVITATION_DATA.page2.brideName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dates & Venue Two-Column Cards */}
        <div className="grid grid-cols-2 gap-[4.5mm] mt-[3.8mm]">
          {/* Dates Card */}
          <div className="bg-[#F8EED6] border-[1.5px] border-[#C89F45] rounded-[2px] p-[3.6mm] flex flex-col justify-between space-y-[2.4mm]">
            <div className="bg-[#FFF8E6] border border-[#C89F45] rounded-[2px] p-[2.6mm] text-center">
              <div className="flex items-center justify-center gap-1.5 text-[#741227]">
                <Calendar className="w-[3.4mm] h-[3.4mm]" />
                <span className="font-english-display text-[7.8pt] font-bold tracking-[0.16em]">
                  {INVITATION_DATA.page2.weddingDateLabel}
                </span>
              </div>
              <p className="font-english-serif mt-[0.6mm] text-[13.8pt] font-bold text-[#4A0817]">
                {INVITATION_DATA.page2.weddingDateValue}
              </p>
            </div>

            <div className="bg-[#FFF8E6] border border-[#C89F45] rounded-[2px] p-[2.6mm] text-center">
              <div className="flex items-center justify-center gap-1.5 text-[#741227]">
                <Clock className="w-[3.4mm] h-[3.4mm]" />
                <span className="font-english-display text-[7.8pt] font-bold tracking-[0.16em]">
                  {INVITATION_DATA.page2.receptionLabel}
                </span>
              </div>
              <p className="font-english-serif mt-[0.6mm] text-[13.8pt] font-bold text-[#4A0817]">
                {INVITATION_DATA.page2.receptionDate}
              </p>
              <p className="font-english-serif text-[11.5pt] font-semibold text-[#6D1025]">
                {INVITATION_DATA.page2.receptionTime}
              </p>
            </div>
          </div>

          {/* Venue & Landmark Card */}
          <div className="bg-[#F8EED6] border-[1.5px] border-[#C89F45] rounded-[2px] p-[3.6mm] flex flex-col justify-between text-center">
            <div>
              <div className="inline-flex items-center justify-center w-[7.5mm] h-[7.5mm] rounded-full bg-[#5C0B1C] text-[#F6E8C3] border border-[#D4AF5A] mb-[1mm]">
                <MapPin className="w-[3.8mm] h-[3.8mm]" />
              </div>
              <p className="font-english-display text-[7.8pt] font-bold tracking-[0.2em] text-[#741227]">
                {INVITATION_DATA.page2.venueLabel}
              </p>
              <h3 className="font-english-serif mt-[0.6mm] text-[14.8pt] font-bold text-[#4A0817]">
                {INVITATION_DATA.page2.venueName}
              </h3>
              <p className="font-english-serif mt-[0.8mm] text-[11.5pt] font-medium text-[#3E1B22] leading-[1.35]">
                {INVITATION_DATA.page2.venueAddressLine1}
                <br />
                {INVITATION_DATA.page2.venueAddressLine2}
              </p>
            </div>

            <div className="pt-[2mm] border-t border-[#C89F45]/60">
              <p className="font-english-display text-[7.8pt] font-bold tracking-[0.18em] text-[#741227]">
                {INVITATION_DATA.page2.landmarkLabel}
              </p>
              <p className="font-english-serif mt-[0.4mm] text-[12.5pt] font-bold text-[#5C0B1C]">
                {INVITATION_DATA.page2.landmarkValue}
              </p>
            </div>
          </div>
        </div>

        <div className="my-[3.2mm]">
          <OrnamentalDivider variant="maroon" className="w-[76mm] mx-auto" />
        </div>

        {/* Directions Section */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="text-center mb-[2.4mm]">
              <div className="inline-flex items-center justify-center w-[7.2mm] h-[7.2mm] rounded-full bg-[#FFF8E6] border border-[#C89F45] text-[#6D1025] mb-[0.6mm]">
                <Navigation className="w-[3.4mm] h-[3.4mm]" />
              </div>
              <h3 className="font-english-display text-[12.5pt] font-bold tracking-[0.2em] text-[#5C0B1C]">
                {INVITATION_DATA.page2.directionsTitle}
              </h3>
            </div>

            <div className="space-y-[2.2mm]">
              {INVITATION_DATA.page2.directions.map((dir) => (
                <div
                  key={dir.id}
                  className="bg-[#F8EED6] border border-[#C89F45]/80 rounded-[2px] px-[4mm] py-[2.2mm] flex items-start gap-[2.8mm]"
                >
                  <div className="bg-[#FFF8E6] border border-[#C89F45] rounded-full p-[1.5mm] mt-[0.3mm]">
                    {dir.id === 'bus' ? (
                      <Bus className="w-[3.6mm] h-[3.6mm] text-[#741227]" />
                    ) : (
                      <TrainFront className="w-[3.6mm] h-[3.6mm] text-[#741227]" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-english-serif text-[11.5pt] font-bold text-[#5C0B1C]">
                      {dir.heading}
                    </h4>
                    <p className="font-english-serif text-[11.2pt] text-[#2C1015] leading-[1.32]">
                      {dir.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[2.5mm] bg-[#FFF8E6] border border-[#C89F45] border-l-[3.5px] border-l-[#741227] rounded-[2px] px-[4mm] py-[2.2mm] flex items-start gap-[2.2mm]">
              <MapPin className="w-[3.8mm] h-[3.8mm] text-[#741227] shrink-0 mt-[0.6mm]" />
              <p className="font-english-serif text-[11.2pt] text-[#3E1B22] leading-[1.35]">
                <strong className="font-english-display text-[8.4pt] tracking-[0.12em] text-[#5C0B1C] mr-1.5">
                  {INVITATION_DATA.page2.venueIdentificationLabel}
                </strong>
                {INVITATION_DATA.page2.venueIdentificationText}
              </p>
            </div>
          </div>

          {/* Decorative English Footer Crest */}
          <div className="mt-[2.5mm] pt-[2mm] border-t border-[#C89F45]/55 flex flex-col items-center">
            <ShankhaPalaMotif className="w-[24mm] h-[10mm] opacity-90" />
            <p className="font-english-serif mt-[0.4mm] text-[10.5pt] font-semibold text-[#6D1025]">
              With warm regards — Ray &amp; Das Families
            </p>
          </div>
        </div>
      </BookletFrame>
    </div>
  );
};
