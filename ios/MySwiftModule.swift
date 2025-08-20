//
//  MySwiftModule.swift
//  testingProject
//
//  Created by latrandasys on 20/08/25.
//

import Foundation

@objc(MySwiftModule)
class MySwiftModule: NSObject{
  
  @objc func showLog(_ message: String){
    print("Swift log: \(message)")
  }
  
  @objc static func requireMainQueueSetup() -> Bool {
    return false
  }
}
