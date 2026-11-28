// Draft: review with a legal professional before publishing.

import type { PolicyDoc, PolicyId } from "@/types";
import { SITE_CONFIG } from "@/data/site";

export const POLICIES: Record<PolicyId, PolicyDoc> = {
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    subtitle:
      "How Soul Print collects, processes, protects, and deletes personal data and uploaded photographs.",
    lastUpdated: "[[POLICY_LAST_UPDATED]]",
    sections: [
      {
        id: "overview",
        heading: "1. Overview & DPDP Act Alignment",
        paragraphs: [
          `This Privacy Policy explains how ${SITE_CONFIG.legalEntityName} ("Soul Print", "we", "our") handles personal data when you browse our website or use the Soul Print mobile application for custom photo printing and gift orders in India.`,
          "We process personal data in alignment with applicable Indian data protection law, including the principles of the Digital Personal Data Protection Act (DPDP Act), collecting only the information strictly required to preview, print, process payment for, and deliver your orders.",
        ],
      },
      {
        id: "data-collected",
        heading: "2. Information We Collect",
        paragraphs: [
          "Depending on how you interact with the app, we collect the following categories of information:",
        ],
        bullets: [
          "Account & Contact Details: Name, mobile number, email address, and saved delivery addresses.",
          "Uploaded Photos & Customizations: Images you choose to upload from your device gallery, custom text overlays, product finish selections, and print preview crops.",
          "Order & Payment Metadata: Order IDs, selected fulfillment mode (Rayakottai store pickup or courier delivery), UPI transaction reference IDs, and invoice records. We do not store your UPI PIN or full bank credentials.",
          "Device & Diagnostic Info: App version, device model, OS version, crash logs, and basic performance diagnostics to keep uploads reliable on mobile networks.",
        ],
      },
      {
        id: "photo-handling",
        heading: "3. How We Handle Your Uploaded Photos",
        paragraphs: [
          "Your personal photos are used solely to render product previews in the app, generate print-ready production files for our studio team, and fulfill your order or resolve any reprint/damage claim.",
          "We never sell, license, or use your private photos for public marketing or AI model training without your separate, explicit written consent.",
          "Production photo files are retained only for [[PHOTO_RETENTION_DAYS]] after order completion (to support quality audits or reprint requests) and are permanently purged thereafter, or earlier upon a verified deletion request.",
        ],
      },
      {
        id: "sharing",
        heading: "4. Third-Party Processors",
        paragraphs: [
          "We share limited order data only with essential service partners bound by confidentiality and security obligations:",
        ],
        bullets: [
          "Payment Gateways & UPI Providers: To verify UPI and digital payments securely.",
          "Courier & Logistics Partners: Name, shipping address, and phone number strictly for All-India doorstep delivery and tracking updates.",
          "Cloud Storage & Infrastructure Providers: Encrypted file storage and notification delivery.",
        ],
      },
      {
        id: "rights",
        heading: "5. Your Rights & Data Deletion",
        paragraphs: [
          "You may review, correct, or request deletion of your account and stored photos at any time from the Soul Print app settings or by emailing our support team.",
          `To request account or photo deletion manually, write to ${SITE_CONFIG.supportEmail} from your registered email or contact ${SITE_CONFIG.supportPhone} during ${SITE_CONFIG.supportHours}. Verified deletion requests are processed within [[DATA_DELETION_TIMELINE]].`,
        ],
      },
      {
        id: "children-security",
        heading: "6. Children's Data & Security Practices",
        paragraphs: [
          "Soul Print services are intended for users aged 18 and above (or minors acting with verifiable parent/guardian consent). We do not knowingly collect personal accounts directly from children.",
          "All photo uploads and order APIs use TLS encryption in transit, restricted studio-floor access controls, and periodic security reviews.",
        ],
      },
      {
        id: "grievance",
        heading: "7. Grievance Officer & Policy Updates",
        paragraphs: [
          `Grievance Officer: ${SITE_CONFIG.grievanceOfficerName} | Email: ${SITE_CONFIG.supportEmail} | Phone: ${SITE_CONFIG.supportPhone}`,
          `Studio Address: ${SITE_CONFIG.store.fullAddress}`,
          "We may update this policy as app features evolve. Material changes will be notified inside the app and reflected by an updated revision date.",
        ],
      },
    ],
  },
  terms: {
    id: "terms",
    title: "Terms & Conditions",
    subtitle:
      "Rules governing use of the Soul Print app, uploaded content, custom print disclaimers, and UPI orders.",
    lastUpdated: "[[POLICY_LAST_UPDATED]]",
    sections: [
      {
        id: "eligibility",
        heading: "1. Acceptance & Eligibility",
        paragraphs: [
          `By downloading or placing an order through Soul Print (operated by ${SITE_CONFIG.legalEntityName}), you agree to these Terms & Conditions. You confirm that you are legally competent to enter into a binding transaction under Indian law.`,
        ],
      },
      {
        id: "user-content",
        heading: "2. Uploaded Content & Intellectual Property",
        paragraphs: [
          "You retain 100% ownership of the photographs and artwork you upload. By submitting an order, you grant Soul Print a limited, temporary, non-exclusive license solely to process, crop, print, inspect, and deliver your physical product.",
          "You represent and warrant that you own the rights to the uploaded images or have obtained permission from the copyright holder and individuals depicted.",
        ],
      },
      {
        id: "prohibited",
        heading: "3. Prohibited Content",
        paragraphs: [
          "Soul Print reserves the right to cancel and refund any order containing content that is:",
        ],
        bullets: [
          "Illegal, defamatory, harassing, hateful, or obscene under Indian law.",
          "Infringing third-party copyrights, trademarks, or publicity rights.",
          "Depicting non-consensual intimate imagery or endangering minors.",
        ],
      },
      {
        id: "print-disclaimers",
        heading: "4. Personalization & Print Disclaimers",
        paragraphs: [
          "Screen-to-Print Color Variance: Mobile displays emit backlit RGB light, whereas physical mugs, fabrics, polymers, and frames absorb ink. Minor tonal shifts in brightness or saturation are normal across physical substrates.",
          "Crop & Bleed Margins: Edges around phone camera cutouts, mug handles, and pillow seams require bleed allowance. Always verify your preview before checkout; low-resolution or blurry source photos may look soft when enlarged.",
        ],
      },
      {
        id: "pricing-upi",
        heading: "5. Pricing, GST & UPI Payments",
        paragraphs: [
          `All prices are listed in Indian Rupees (INR). Applicable taxes (GSTIN: ${SITE_CONFIG.gstin}) and shipping charges (free for Rayakottai store pickup) are itemized clearly before payment.`,
          "Orders enter print production only after UPI or authorized payment confirmation. If a UPI debit occurs without order confirmation due to a network timeout, the amount is automatically reconciled or refunded per banking rails.",
        ],
      },
      {
        id: "liability-law",
        heading: "6. Limitation of Liability & Governing Law",
        paragraphs: [
          "To the maximum extent permitted by law, Soul Print's aggregate liability for any order claim shall not exceed the amount actually paid by you for that order.",
          "These Terms are governed by the laws of India. Subject to applicable consumer protection rights, disputes fall under the jurisdiction of competent courts in [[JURISDICTION_COURT_CITY]] (Krishnagiri District, Tamil Nadu).",
        ],
      },
    ],
  },
  shipping: {
    id: "shipping",
    title: "Shipping & Refund Policy",
    subtitle:
      "Production timelines, local Rayakottai studio pickup, All-India courier delivery, and reprint/refund rules.",
    lastUpdated: "[[POLICY_LAST_UPDATED]]",
    sections: [
      {
        id: "production",
        heading: "1. Studio Processing & Dispatch",
        paragraphs: [
          `Every item is printed to order at our studio (${SITE_CONFIG.store.fullAddress}). Standard studio printing and quality inspection takes ${SITE_CONFIG.shipping.dispatchWindow} from payment confirmation.`,
        ],
      },
      {
        id: "delivery-pickup",
        heading: "2. Local Pickup vs. All-India Delivery",
        paragraphs: [
          "Choose your preferred fulfillment mode inside the app at checkout:",
        ],
        bullets: [
          `Rayakottai Studio Pickup (Free): Orders are typically ready within ${SITE_CONFIG.store.pickupReadyWindow}. Pick up in person during ${SITE_CONFIG.store.hours} by showing your in-app pickup code.`,
          `Tamil Nadu & Nearby Regions: Estimated ${SITE_CONFIG.shipping.tamilNaduDeliveryWindow} after dispatch.`,
          `Rest of India Courier Delivery: Estimated ${SITE_CONFIG.shipping.panIndiaDeliveryWindow} after dispatch via tracked courier partners.`,
        ],
      },
      {
        id: "cancellation",
        heading: "3. Order Cancellation Window",
        paragraphs: [
          "Because production starts promptly on custom keepsakes, orders may only be cancelled within [[CANCELLATION_WINDOW]] of payment or before print status changes to 'In Production' in the app—whichever is earlier.",
        ],
      },
      {
        id: "non-returnable",
        heading: "4. Personalized Item Return & Reprint Policy",
        paragraphs: [
          "Customized photo products are made uniquely for you and cannot be resold; therefore, change-of-mind returns or wrong-phone-model selections made by the customer are not eligible for return.",
          "However, we gladly offer a free reprint or full refund if your item arrives physically damaged in transit, has a manufacturing defect, contains the wrong product, or was misprinted by our studio.",
        ],
      },
      {
        id: "damage-claim",
        heading: "5. Reporting Damage or Defects",
        paragraphs: [
          `Please inspect your parcel upon delivery and report any transit damage, broken mug/frame, or print defect within [[DAMAGE_REPORT_WINDOW]] of delivery by emailing ${SITE_CONFIG.supportEmail} or messaging support at ${SITE_CONFIG.supportPhone}.`,
          "Include your Order ID along with clear unboxing photos or a short unboxing video showing the shipping label and the issue so we can approve a fast replacement.",
        ],
      },
      {
        id: "refunds",
        heading: "6. Refunds & Failed UPI Transactions",
        paragraphs: [
          "Approved refunds are credited back to the original UPI ID or payment source within [[REFUND_TIMELINE]] after verification.",
          "For failed UPI payments where your bank account was debited without generating an order, funds are normally auto-reversed by your bank/NPCI within [[FAILED_PAYMENT_REVERSAL_WINDOW]]. Share your UPI Reference (UTR) number with our team if it has not settled after that window.",
        ],
      },
    ],
  },
  contact: {
    id: "contact",
    title: "Contact & Studio Details",
    subtitle:
      "Reach our Krishnagiri print studio for order assistance, bulk gift inquiries, or phone-model availability.",
    lastUpdated: "[[POLICY_LAST_UPDATED]]",
    sections: [
      {
        id: "studio",
        heading: "Flagship Print Studio & Pickup Counter",
        paragraphs: [
          SITE_CONFIG.store.name,
          ...SITE_CONFIG.store.addressLines,
          `Studio & Support Hours: ${SITE_CONFIG.store.hours}`,
        ],
      },
      {
        id: "support",
        heading: "Customer Support Channels",
        paragraphs: [
          `Phone / WhatsApp Support: ${SITE_CONFIG.supportPhone}`,
          `Support Email: ${SITE_CONFIG.supportEmail}`,
          "When contacting us about an existing order, keep your Soul Print Order ID (and phone model if inquiring about a cover) ready.",
        ],
      },
      {
        id: "entity",
        heading: "Business & Grievance Details",
        paragraphs: [
          `Legal Entity: ${SITE_CONFIG.legalEntityName}`,
          `GSTIN: ${SITE_CONFIG.gstin}`,
          `Grievance Officer: ${SITE_CONFIG.grievanceOfficerName}`,
        ],
      },
    ],
  },
} as const;
