import SceneKit
import SwiftUI

extension Color {
    static let night = Color(red: 16 / 255, green: 28 / 255, blue: 53 / 255)
    static let sky = Color(red: 145 / 255, green: 201 / 255, blue: 232 / 255)
    static let sunset = Color(red: 1, green: 146 / 255, blue: 112 / 255)
    static let cream = Color(red: 248 / 255, green: 244 / 255, blue: 234 / 255)
    static let mint = Color(red: 168 / 255, green: 213 / 255, blue: 186 / 255)
}

struct WorldScene: View {
    let game: NativeGame
    var stage = 1
    var giftChoice: Int? = nil
    var giftCount = 3
    @Environment(\.layoutDirection) private var layoutDirection
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var scene: SCNScene?

    var body: some View {
        SceneView(scene: scene, pointOfView: scene?.rootNode.childNode(withName: "camera", recursively: false),
                  options: [.autoenablesDefaultLighting], preferredFramesPerSecond: reduceMotion ? 15 : 30,
                  antialiasingMode: .multisampling2X)
            .background(Color.night)
            .accessibilityHidden(true)
            .onAppear { rebuild() }
            .onChange(of: game) { _, _ in rebuild() }
            .onChange(of: stage) { _, _ in rebuild() }
            .onChange(of: giftChoice) { _, _ in rebuild() }
            .onChange(of: giftCount) { _, _ in rebuild() }
            .onChange(of: layoutDirection) { _, _ in rebuild() }
            .onChange(of: reduceMotion) { _, _ in rebuild() }
    }

    private func rebuild() {
        let count = min(3, max(1, giftCount))
        let choice = giftChoice.map { layoutDirection == .rightToLeft ? count - 1 - $0 : $0 }
        scene = WorldBuilder.make(game, stage: stage, animated: !reduceMotion, giftChoice: choice, giftCount: count)
    }
}

enum WorldBuilder {
    private static let blue = UIColor(red: 145 / 255, green: 201 / 255, blue: 232 / 255, alpha: 1)
    private static let orange = UIColor(red: 1, green: 146 / 255, blue: 112 / 255, alpha: 1)
    private static let mint = UIColor(red: 168 / 255, green: 213 / 255, blue: 186 / 255, alpha: 1)
    private static let cream = UIColor(red: 248 / 255, green: 244 / 255, blue: 234 / 255, alpha: 1)

    static func make(_ game: NativeGame, stage: Int, animated: Bool, giftChoice: Int? = nil, giftCount: Int = 3) -> SCNScene {
        let scene = SCNScene()
        scene.background.contents = UIColor(red: 16 / 255, green: 28 / 255, blue: 53 / 255, alpha: 1)
        scene.fogColor = UIColor(red: 16 / 255, green: 28 / 255, blue: 53 / 255, alpha: 1)
        scene.fogStartDistance = 13
        scene.fogEndDistance = 24
        let camera = SCNNode()
        camera.name = "camera"
        camera.camera = SCNCamera()
        camera.camera?.fieldOfView = 47
        camera.position = SCNVector3(0, 3.5, 11)
        camera.eulerAngles = SCNVector3(-0.23, 0, 0)
        scene.rootNode.addChildNode(camera)
        let keyLight = SCNNode()
        keyLight.light = SCNLight()
        keyLight.light?.type = .omni
        keyLight.light?.color = stage >= 4 ? orange : blue
        keyLight.light?.intensity = 750
        keyLight.position = SCNVector3(-4, 7, 5)
        scene.rootNode.addChildNode(keyLight)
        let fill = SCNNode()
        fill.light = SCNLight()
        fill.light?.type = .ambient
        fill.light?.color = blue
        fill.light?.intensity = 230
        scene.rootNode.addChildNode(fill)
        let world = SCNNode()
        scene.rootNode.addChildNode(world)

        switch game {
        case .story:
            for index in 0..<5 {
                let x = Float(index - 2) * 1.8
                let y: Float = index.isMultiple(of: 2) ? 0 : 0.55
                let island = node(SCNCone(topRadius: 0.9, bottomRadius: 0.15, height: 1.2), color: index < stage ? mint : blue)
                island.position = SCNVector3(x, y, Float(index % 2) * -0.7)
                island.eulerAngles.z = .pi
                world.addChildNode(island)
                let surface = node(SCNCylinder(radius: 0.9, height: 0.12), color: index < stage ? cream : blue)
                surface.position = SCNVector3(x, y + 0.63, Float(index % 2) * -0.7)
                world.addChildNode(surface)
                let marker = node(SCNSphere(radius: 0.12), color: orange, glow: true)
                marker.position = SCNVector3(x, y + 0.95, Float(index % 2) * -0.7)
                world.addChildNode(marker)
                if animated && index == stage - 1 {
                    marker.runAction(.repeatForever(.sequence([.scale(to: 1.5, duration: 0.8), .scale(to: 1.0, duration: 0.8)])))
                }
                if index < 4 {
                    let bridge = node(SCNBox(width: 1.1, height: 0.08, length: 0.32, chamferRadius: 0.04), color: cream)
                    bridge.position = SCNVector3(x + 0.9, y + 0.68, -0.35)
                    bridge.eulerAngles.z = index.isMultiple(of: 2) ? 0.24 : -0.24
                    world.addChildNode(bridge)
                }
            }
        case .mind:
            for index in 0..<2 {
                let orb = node(SCNSphere(radius: 1.35), color: index == 0 ? blue : orange)
                orb.position = SCNVector3(index == 0 ? -1.55 : 1.55, 0.6, 0)
                world.addChildNode(orb)
                let orbit = node(SCNTorus(ringRadius: 1.65, pipeRadius: 0.025), color: cream, glow: true)
                orbit.position = orb.position
                orbit.eulerAngles.x = 0.45
                world.addChildNode(orbit)
            }
        case .lines:
            for index in 0..<7 {
                let bar = node(SCNBox(width: index == 6 ? 0.12 : CGFloat(4.8 - Double(index % 3) * 0.7), height: 0.13,
                                      length: 0.2, chamferRadius: 0.055), color: index == 6 ? orange : blue, glow: index == 6)
                bar.position = SCNVector3(index == 6 ? 1.4 : 0, Float(6 - index) * 0.38 - 0.7, Float(index) * -0.08)
                world.addChildNode(bar)
            }
        case .moments:
            for index in 0..<5 {
                let frame = node(SCNBox(width: 1.15, height: 1.45, length: 0.12, chamferRadius: 0.1), color: index.isMultiple(of: 2) ? cream : blue)
                frame.position = SCNVector3(Float(index - 2) * 1.55, Float(index % 2) * 0.35, Float(abs(index - 2)) * -0.55)
                frame.eulerAngles.y = Float(index - 2) * -0.14
                world.addChildNode(frame)
                let dot = node(SCNSphere(radius: 0.1), color: orange, glow: true)
                dot.position = SCNVector3(frame.position.x, -1.2, frame.position.z)
                world.addChildNode(dot)
            }
        case .unspoken:
            let stageNode = node(SCNCylinder(radius: 3, height: 0.32), color: blue)
            stageNode.position.y = -0.7
            world.addChildNode(stageNode)
            for index in 0..<2 {
                let curtain = node(SCNBox(width: 0.8, height: 3.5, length: 0.35, chamferRadius: 0.15), color: orange)
                curtain.position = SCNVector3(index == 0 ? -3 : 3, 0.8, -0.7)
                world.addChildNode(curtain)
                let actor = node(SCNCapsule(capRadius: 0.3, height: 1.25), color: index == 0 ? cream : mint)
                actor.position = SCNVector3(index == 0 ? -0.7 : 0.7, 0.1, 0)
                actor.eulerAngles.z = index == 0 ? -0.2 : 0.2
                world.addChildNode(actor)
            }
        case .sync:
            for index in 0..<25 {
                let x = Float(index - 12) * 0.29
                for row in 0..<2 {
                    let wave = node(SCNSphere(radius: 0.09), color: row == 0 ? blue : orange, glow: true)
                    wave.position = SCNVector3(x, sin(x * 1.3 + Float(row) * 0.7) + Float(row) * 0.5, Float(row) * -0.6)
                    world.addChildNode(wave)
                }
            }
        case .timed:
            let count = min(3, max(1, giftCount))
            for index in 0..<count {
                let x = (Float(index) - Float(count - 1) / 2) * 2.0
                let color = [blue, orange, mint][index]
                let gift = node(SCNBox(width: 1.55, height: 1.1, length: 1.45, chamferRadius: 0.09), color: color)
                gift.position = SCNVector3(x, 0, 0)
                world.addChildNode(gift)
                let ribbon = node(SCNBox(width: 0.23, height: 1.13, length: 1.48, chamferRadius: 0.025), color: cream)
                ribbon.position = gift.position
                world.addChildNode(ribbon)
                let lid = node(SCNBox(width: 1.68, height: 0.28, length: 1.57, chamferRadius: 0.06), color: color)
                lid.position = SCNVector3(x, 0.68, 0)
                world.addChildNode(lid)
                let bow = node(SCNTorus(ringRadius: 0.26, pipeRadius: 0.075), color: cream, glow: true)
                bow.position = SCNVector3(0, 0.27, 0)
                bow.eulerAngles.x = .pi / 2
                lid.addChildNode(bow)
                if giftChoice == index {
                    if animated {
                        lid.runAction(.group([.moveBy(x: 0, y: 0.95, z: -0.25, duration: 0.45), .rotateBy(x: -0.3, y: 0, z: 0.18, duration: 0.45)]))
                    } else { lid.position.y += 0.95 }
                    let sparkle = node(SCNSphere(radius: 0.22), color: cream, glow: true)
                    sparkle.position = SCNVector3(x, 1.08, 0)
                    world.addChildNode(sparkle)
                }
            }
        case .curtain:
            for index in 0..<3 {
                let door = node(SCNBox(width: 1.4, height: 2.6, length: 0.3, chamferRadius: 0.12), color: [blue, orange, mint][index])
                door.position = SCNVector3(Float(index - 1) * 2.05, 0.3, index == 1 ? -0.7 : 0)
                door.eulerAngles.y = Float(index - 1) * -0.16
                world.addChildNode(door)
                let knob = node(SCNSphere(radius: 0.08), color: cream, glow: true)
                knob.position = SCNVector3(door.position.x + 0.45, 0.25, door.position.z + 0.2)
                world.addChildNode(knob)
            }
        case .messages:
            for index in 0..<2 {
                let capsule = node(SCNCapsule(capRadius: 0.6, height: 2.55), color: index == 0 ? blue : orange)
                capsule.position = SCNVector3(index == 0 ? -1.2 : 1.2, 0.4, 0)
                capsule.eulerAngles.z = index == 0 ? -0.25 : 0.25
                world.addChildNode(capsule)
                let band = node(SCNTorus(ringRadius: 0.65, pipeRadius: 0.05), color: cream, glow: true)
                band.position = capsule.position
                band.eulerAngles.z = capsule.eulerAngles.z
                world.addChildNode(band)
            }
        case .afterhours:
            let moon = node(SCNSphere(radius: 1.05), color: cream, glow: true)
            moon.position = SCNVector3(1.5, 1.5, -1)
            world.addChildNode(moon)
            for index in 0..<35 {
                let star = node(SCNSphere(radius: CGFloat(index % 4 == 0 ? 0.065 : 0.035)), color: index.isMultiple(of: 3) ? orange : blue, glow: true)
                star.position = SCNVector3(Float((index * 37) % 90) / 10 - 4.5,
                                          Float((index * 19) % 45) / 10 - 0.6, Float(index % 7) * -0.35)
                world.addChildNode(star)
            }
        }
        world.eulerAngles.y = -0.12
        if animated {
            world.runAction(.repeatForever(.sequence([.rotateBy(x: 0, y: 0.12, z: 0, duration: 5), .rotateBy(x: 0, y: -0.12, z: 0, duration: 5)])))
        }
        return scene
    }

    private static func node(_ geometry: SCNGeometry, color: UIColor, glow: Bool = false) -> SCNNode {
        let material = SCNMaterial()
        material.diffuse.contents = color
        material.metalness.contents = 0.25
        material.roughness.contents = 0.35
        if glow { material.emission.contents = color; material.emission.intensity = 0.65 }
        geometry.materials = [material]
        return SCNNode(geometry: geometry)
    }
}
