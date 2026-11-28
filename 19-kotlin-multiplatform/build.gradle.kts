import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    kotlin("multiplatform") version "2.4.21"
}

group = "com.example"
version = "1.0.0"

repositories {
    mavenCentral()
}

kotlin {
    jvm {
        compilerOptions.jvmTarget.set(JvmTarget.JVM_21)
    }
    js {
        nodejs()
        binaries.executable()
    }
    sourceSets {
        commonTest.dependencies {
            implementation(kotlin("test"))
        }
    }
}

tasks.register<JavaExec>("runJvm") {
    group = "application"
    description = "Run the JVM example using the shared Kotlin code."
    val main = kotlin.targets.getByName("jvm").compilations.getByName("main")
    classpath(main.output.allOutputs, main.runtimeDependencyFiles)
    mainClass.set("com.example.MainKt")
}
