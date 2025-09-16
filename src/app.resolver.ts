import { Resolver, Query, Args } from '@nestjs/graphql';

@Resolver('api/graphql')
export class AppResolver {
  @Query(() => String)
  hello(@Args('id') id: string): string {
    return `Hello World! ${id}`;
  }
  @Query(() => String)
  dd(@Args('id') id: string): string {
    return `Hello World! dd ${id}`;
  }
}
