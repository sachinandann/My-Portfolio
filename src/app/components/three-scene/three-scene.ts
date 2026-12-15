
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild
} from '@angular/core';

import * as THREE from 'three';

@Component({
  selector: 'app-three-scene',
  standalone: true,
  templateUrl: './three-scene.html',
  styleUrl: './three-scene.css'
})
export class ThreeScene implements AfterViewInit, OnDestroy {

  @ViewChild('canvasContainer')
  canvasContainer!: ElementRef<HTMLDivElement>;

  private renderer!: THREE.WebGLRenderer;
  private animationId = 0;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private object!: THREE.Mesh;

  ngAfterViewInit(): void {
    this.initThree();
    this.animate();
  }

  initThree(): void {

    const container = this.canvasContainer.nativeElement;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );

    this.camera.position.z = 5;

    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    container.appendChild(this.renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(
      1,
      0.3,
      120,
      16
    );

    const material = new THREE.MeshStandardMaterial({
      color: 0x9945ff,
      metalness: 0.7,
      roughness: 0.2
    });

    this.object = new THREE.Mesh(geometry, material);

    this.scene.add(this.object);

    const light = new THREE.PointLight(0xffffff, 100);
    light.position.set(3, 3, 5);

    this.scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 1);
    this.scene.add(ambient);
  }

  animate = (): void => {

    this.animationId = requestAnimationFrame(this.animate);

    this.object.rotation.x += 0.005;
    this.object.rotation.y += 0.01;

    this.renderer.render(this.scene, this.camera);
  };

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.domElement.remove();
    }

    this.object?.geometry.dispose();
    (this.object?.material as THREE.Material)?.dispose();
  }
}
