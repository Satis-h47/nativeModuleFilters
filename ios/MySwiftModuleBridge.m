//
//  MySwiftModuleBridge.m
//  testingProject
//
//  Created by latrandasys on 20/08/25.
//

//#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(MySwiftModule, NSObject)

RCT_EXTERN_METHOD(showLog:(NSString *)message)

@end
