// Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit.
import SwiftUI
import UIKit

public enum LKTokens {
    public enum Colors {
        /// Plum ground for glossy workspace chrome and hero
        public static let dashboardShell = dynamic(0x211a36, 0x19142a)
        /// Violet dashboard metric accent
        public static let dashboardViolet = dynamic(0x58378a, 0xd4b8ff)
        /// Sky dashboard metric accent
        public static let dashboardSky = dynamic(0x215685, 0x90cbff)
        /// Mint dashboard metric accent
        public static let dashboardMint = dynamic(0x176449, 0x87e7c4)
        /// Peach dashboard metric accent
        public static let dashboardPeach = dynamic(0x884027, 0xffc0a4)
        /// Violet hero ornament
        public static let dashboardGlassViolet = dynamic(0xa974f4, 0xa974f4)
        /// Bright sky tint for workspace and phone surfaces
        public static let dashboardGlassSky = dynamic(0x79bdff, 0x90cbff)
        /// Warm sunlight tint for public and account screens
        public static let dashboardGlassSun = dynamic(0xffdb82, 0xffc470)
        /// Mint hero ornament
        public static let dashboardGlassMint = dynamic(0x55daba, 0x55daba)
        /// Coral hero ornament
        public static let dashboardGlassCoral = dynamic(0xf691a7, 0xf691a7)
        /// Page ground
        public static let bg = dynamic(0xffffff, 0x071a1c)
        /// Cards, dialogs and form controls
        public static let surface = dynamic(0xffffff, 0x0e282b)
        /// Quiet areas behind cards, table headings
        public static let sunken = dynamic(0xf1f6f5, 0x0a2124)
        /// Main text
        public static let ink = dynamic(0x0b2a2d, 0xeaf4f3)
        /// Secondary text
        public static let inkMuted = dynamic(0x4a6062, 0xa5bdbd)
        /// Dividers and card edges, decorative only
        public static let line = dynamic(0xcfdad9, 0x28484b)
        /// Edges of form controls; must reach 3:1
        public static let control = dynamic(0x6b8283, 0x7d9a9b)
        /// Large brand blocks: hero, sidebar, footer
        public static let brand = dynamic(0x0b3a3d, 0x0f4448)
        /// Text on brand blocks
        public static let onBrand = dynamic(0xffffff, 0xffffff)
        /// Secondary text on brand blocks
        public static let onBrandMuted = dynamic(0xc5dcda, 0xc5dcda)
        /// The one main action on a screen
        public static let action = dynamic(0xffc24b, 0xffc24b)
        /// Main action, hovered
        public static let actionHover = dynamic(0xf5b02d, 0xffd07a)
        /// Text on the main action
        public static let onAction = dynamic(0x2b1c00, 0x2b1c00)
        /// Links, selected controls, progress
        public static let accent = dynamic(0x14777a, 0x5cc9c5)
        /// Text or ticks on accent
        public static let onAccent = dynamic(0xffffff, 0x05191b)
        /// Selected rows, neutral badges, notices
        public static let accentSoft = dynamic(0xe2f0ee, 0x143b3e)
        /// Confirmed, saved, collected
        public static let success = dynamic(0x14532d, 0x8fdcab)
        /// Behind success text
        public static let successSoft = dynamic(0xdcf2e3, 0x123a26)
        /// Needs attention, not broken
        public static let warning = dynamic(0x734800, 0xffd07a)
        /// Behind warning text
        public static let warningSoft = dynamic(0xfff0cf, 0x3d2f0e)
        /// Errors and destructive actions
        public static let danger = dynamic(0xa32018, 0xffb0a6)
        /// Behind danger text
        public static let dangerSoft = dynamic(0xfde4e0, 0x4a1a16)
        /// Text on a danger button
        public static let onDanger = dynamic(0xffffff, 0x3a0703)
        /// Keyboard focus ring
        public static let focus = dynamic(0x14777a, 0xffc24b)

        private static func dynamic(_ light: UInt32, _ dark: UInt32) -> Color {
            Color(UIColor { $0.userInterfaceStyle == .dark ? rgb(dark) : rgb(light) })
        }

        private static func rgb(_ hex: UInt32) -> UIColor {
            UIColor(
                red: CGFloat((hex >> 16) & 0xff) / 255,
                green: CGFloat((hex >> 8) & 0xff) / 255,
                blue: CGFloat(hex & 0xff) / 255,
                alpha: 1
            )
        }
    }

    public enum Space {
        public static let x1: CGFloat = 4
        public static let x2: CGFloat = 8
        public static let x3: CGFloat = 12
        public static let x4: CGFloat = 16
        public static let x5: CGFloat = 20
        public static let x6: CGFloat = 24
        public static let x8: CGFloat = 32
        public static let x10: CGFloat = 40
        public static let x12: CGFloat = 48
        public static let x16: CGFloat = 64
        public static let x20: CGFloat = 80
    }

    public enum Radius {
        public static let sm: CGFloat = 8
        public static let control: CGFloat = 12
        public static let card: CGFloat = 20
        public static let block: CGFloat = 28
        public static let pill: CGFloat = 999
    }

    public enum Size {
        public static let target: CGFloat = 44
        public static let control: CGFloat = 48
        public static let content: CGFloat = 1200
        public static let reading: CGFloat = 680
        public static let form: CGFloat = 420
        public static let sidebar: CGFloat = 256
    }

    public enum TextSize {
        public static let xs: CGFloat = 13
        public static let sm: CGFloat = 14
        public static let base: CGFloat = 16
        public static let lg: CGFloat = 18
        public static let xl: CGFloat = 22
        public static let x2xl: CGFloat = 28
        public static let x3xl: CGFloat = 36
        public static let x4xl: CGFloat = 48
        public static let display: CGFloat = 68
    }

    public static let fontFamily = "Hanken Grotesk"
}
